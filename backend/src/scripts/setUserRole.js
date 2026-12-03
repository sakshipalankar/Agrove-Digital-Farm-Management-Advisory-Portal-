import mongoose from 'mongoose';
import { pathToFileURL } from 'url';
import { env } from '../config/env.js';
import User from '../models/User.js';

export const VALID_ROLES = ['farmer', 'advisor', 'admin'];

const USAGE = [
  'Usage:',
  '  npm run role -- <email> <farmer|advisor|admin> [--password <newPassword>]',
  '  npm run role -- --list',
].join('\n');

/**
 * Parse and validate CLI arguments for user role updates or user listing.
 * @param {string[]} argv - CLI arguments excluding node executable and script path.
 * @returns {{ mode: 'list' } | { mode: 'update', email: string, role: string, password: string | undefined }}
 */
export function parseRoleArgs(argv = []) {
  const args = Array.isArray(argv) ? [...argv] : [];
  if (args.includes('--help') || args.includes('-h')) {
    const err = new Error(USAGE);
    err.isUsage = true;
    throw err;
  }

  if (args.includes('--list')) {
    return { mode: 'list' };
  }

  let password;
  const positional = [];

  for (let i = 0; i < args.length; i += 1) {
    const token = args[i];
    if (token === '--password' || token === '-p') {
      if (i + 1 >= args.length) {
        throw new Error(`Missing value after ${token}.\n${USAGE}`);
      }
      password = args[i + 1];
      i += 1;
    } else if (token.startsWith('--password=')) {
      password = token.slice('--password='.length);
    } else if (token.startsWith('-')) {
      throw new Error(`Unknown option: ${token}\n${USAGE}`);
    } else {
      positional.push(token);
    }
  }

  if (positional.length !== 2) {
    throw new Error(`Expected <email> and <role>.\n${USAGE}`);
  }

  const email = String(positional[0] || '').trim().toLowerCase();
  const role = String(positional[1] || '').trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error(`Invalid email address: "${positional[0]}"`);
  }

  if (!VALID_ROLES.includes(role)) {
    throw new Error(`Invalid role "${positional[1]}". Must be one of: ${VALID_ROLES.join(', ')}.`);
  }

  if (password !== undefined && String(password).length < 8) {
    throw new Error('Password must be at least 8 characters long.');
  }

  return { mode: 'update', email, role, password };
}

/**
 * Update an existing user's role (and optionally reset their password) without touching other records.
 * @param {{ email: string, role: string, password?: string }} options
 */
export async function applyUserRoleChange({ email, role, password }) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedRole = String(role || '').trim().toLowerCase();

  if (!VALID_ROLES.includes(normalizedRole)) {
    throw new Error(`Invalid role "${role}". Must be one of: ${VALID_ROLES.join(', ')}.`);
  }

  if (password !== undefined && String(password).length < 8) {
    throw new Error('Password must be at least 8 characters long.');
  }

  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    throw new Error(`No user found with email "${normalizedEmail}".`);
  }

  const previousRole = user.role;
  user.role = normalizedRole;
  if (password !== undefined) {
    user.password = password;
  }

  await user.save();

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    previousRole,
    role: user.role,
    passwordUpdated: password !== undefined,
  };
}

/**
 * Fetch lightweight user records for CLI listing.
 */
export async function listUsersSummary() {
  return User.find({}, 'name email role isActive createdAt')
    .sort({ createdAt: -1 })
    .lean();
}

async function runCli() {
  let parsed;
  try {
    parsed = parseRoleArgs(process.argv.slice(2));
  } catch (err) {
    if (err.isUsage) {
      console.log(err.message);
      process.exit(0);
    }
    console.error(`[Role CLI Error] ${err.message}`);
    process.exit(1);
  }

  const isAtlas = env.MONGO_URI.startsWith('mongodb+srv://');
  await mongoose.connect(env.MONGO_URI, {
    serverSelectionTimeoutMS: isAtlas ? 10000 : 5000,
  });

  try {
    if (parsed.mode === 'list') {
      const users = await listUsersSummary();
      console.log(`Found ${users.length} user(s) in ${mongoose.connection.name}:`);
      for (const u of users) {
        console.log(`- ${u.email} | role=${u.role} | name="${u.name}" | active=${u.isActive}`);
      }
      return;
    }

    const result = await applyUserRoleChange(parsed);
    console.log(
      `[Role CLI] Updated ${result.email} (${result.name}): role "${result.previousRole}" -> "${result.role}"${
        result.passwordUpdated ? ' (password updated)' : ''
      }.`
    );
  } finally {
    await mongoose.connection.close();
  }
}

const isEntryPoint =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isEntryPoint) {
  runCli().catch((err) => {
    console.error(`[Role CLI Error] ${err.message}`);
    process.exit(1);
  });
}
