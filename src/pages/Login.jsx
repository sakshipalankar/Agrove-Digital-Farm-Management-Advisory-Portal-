import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="auth-page">

      <div className="auth-brand">
        <div className="auth-logo">AGROVE</div>
        <p>Your land. Your records.</p>
      </div>

      <div className="auth-layout">

        <div className="auth-intro">
          <div className="auth-label">WELCOME BACK</div>

          <h1>
            Your farm
            <span>is waiting.</span>
          </h1>

          <p>
            Sign in to continue managing your fields and keeping
            your farming activities organized.
          </p>
        </div>

        <div className="auth-form-box">

          <h2>Sign In</h2>

          <p className="auth-form-subtitle">
            Enter your details to access your farm space.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/dashboard");
            }}
          >

            <div className="auth-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" className="auth-submit">
              Sign In
              <span>→</span>
            </button>

          </form>

          <div className="auth-switch">
            <span>Don't have an account?</span>

            <button onClick={() => navigate("/signup")}>
              Create Account
            </button>
          </div>

        </div>

      </div>

      <button
        className="auth-back"
        onClick={() => navigate("/")}
      >
        ← Back to Agrove
      </button>

    </div>
  );
}

export default Login;