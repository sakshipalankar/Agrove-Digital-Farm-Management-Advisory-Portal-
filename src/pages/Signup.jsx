import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="auth-page signup-page">

      <div className="auth-brand">
        <div className="auth-logo">AGROVE</div>
        <p>Your land. Your records.</p>
      </div>

      <div className="auth-layout">

        <div className="auth-intro">

          <div className="auth-label">CREATE YOUR SPACE</div>

          <h1>
            Start with
            <span>your farm.</span>
          </h1>

          <p>
            Create your Agrove account and bring your fields,
            activities and farm records together.
          </p>

        </div>

        <div className="auth-form-box signup-form-box">

          <h2>Create Account</h2>

          <p className="auth-form-subtitle">
            Set up your account to get started with Agrove.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/login");
            }}
          >

            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>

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
                placeholder="Create a password"
                required
              />
            </div>

            <div className="auth-field">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                required
              />
            </div>

            <button type="submit" className="auth-submit">
              Create Account
              <span>→</span>
            </button>

          </form>

          <div className="auth-switch">
            <span>Already have an account?</span>

            <button onClick={() => navigate("/login")}>
              Sign In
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

export default Signup;