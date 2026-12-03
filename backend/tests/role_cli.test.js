import { test, describe, before, after } from 'node:test';
import assert from 'node:assert';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import User from '../src/models/User.js';
import {
  applyUserRoleChange,
  listUsersSummary,
  parseRoleArgs,
} from '../src/scripts/setUserRole.js';

describe('Role CLI Script Tests (setUserRole.js)', () => {
  let mongod;

  before(async () => {
    mongod = await MongoMemoryServer.create({
      instance: { launchTimeout: 60000 },
      binary: { checkMD5: false },
    });
    await mongoose.connect(mongod.getUri());
  });

  after(async () => {
    await mongoose.connection.close();
    if (mongod) await mongod.stop();
  });

  test('parseRoleArgs parses --list, positional args, and --password forms', () => {
    assert.deepStrictEqual(parseRoleArgs(['--list']), { mode: 'list' });

    assert.deepStrictEqual(
      parseRoleArgs(['Admin@Agrove.org', 'ADMIN', '--password', 'AdminPassword123!']),
      {
        mode: 'update',
        email: 'admin@agrove.org',
        role: 'admin',
        password: 'AdminPassword123!',
      }
    );

    assert.deepStrictEqual(
      parseRoleArgs(['sunita.advisor@agrove.org', 'advisor', '--password=Password123!']),
      {
        mode: 'update',
        email: 'sunita.advisor@agrove.org',
        role: 'advisor',
        password: 'Password123!',
      }
    );

    assert.deepStrictEqual(parseRoleArgs(['farmer@agrove.org', 'farmer']), {
      mode: 'update',
      email: 'farmer@agrove.org',
      role: 'farmer',
      password: undefined,
    });
  });

  test('parseRoleArgs rejects invalid arguments and weak passwords', () => {
    assert.throws(() => parseRoleArgs(['only-email@agrove.org']), /Expected <email> and <role>/i);
    assert.throws(() => parseRoleArgs(['not-an-email', 'admin']), /Invalid email/i);
    assert.throws(() => parseRoleArgs(['user@agrove.org', 'superuser']), /Invalid role/i);
    assert.throws(() => parseRoleArgs(['user@agrove.org', 'admin', '--password', 'short']), /at least 8/i);
    assert.throws(() => parseRoleArgs(['user@agrove.org', 'admin', '--password']), /Missing value/i);
  });

  test('applyUserRoleChange updates role and password safely without modifying other records', async () => {
    await User.create({
      name: 'CLI Test Farmer',
      email: 'cli.test@agrove.org',
      password: 'OldPassword123!',
      role: 'farmer',
    });

    const res1 = await applyUserRoleChange({
      email: 'CLI.Test@agrove.org',
      role: 'admin',
      password: 'NewAdminPassword1!',
    });

    assert.strictEqual(res1.previousRole, 'farmer');
    assert.strictEqual(res1.role, 'admin');
    assert.strictEqual(res1.passwordUpdated, true);

    const updated = await User.findOne({ email: 'cli.test@agrove.org' }).select('+password');
    assert.strictEqual(updated.role, 'admin');
    assert.strictEqual(await updated.comparePassword('NewAdminPassword1!'), true);
    assert.strictEqual(await updated.comparePassword('OldPassword123!'), false);

    // Promote to advisor without changing password
    const res2 = await applyUserRoleChange({
      email: 'cli.test@agrove.org',
      role: 'advisor',
    });
    assert.strictEqual(res2.previousRole, 'admin');
    assert.strictEqual(res2.role, 'advisor');
    assert.strictEqual(res2.passwordUpdated, false);

    const advisorDoc = await User.findOne({ email: 'cli.test@agrove.org' }).select('+password');
    assert.strictEqual(advisorDoc.role, 'advisor');
    assert.strictEqual(await advisorDoc.comparePassword('NewAdminPassword1!'), true);

    const list = await listUsersSummary();
    assert.strictEqual(list.length, 1);
    assert.strictEqual(list[0].email, 'cli.test@agrove.org');
    assert.strictEqual(list[0].password, undefined);

    await assert.rejects(
      () => applyUserRoleChange({ email: 'missing@agrove.org', role: 'admin' }),
      /No user found/i
    );
  });
});
