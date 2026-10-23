import { useNavigate } from "react-router-dom";

function ChangePassword() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  return (
    <div className="change-password-page">

      {/* HEADER */}
      <section className="change-password-header">
        <div>
          <div className="change-password-label">
            CHANGE PASSWORD
          </div>

          <h1>
            Keep your account
            <span>secure.</span>
          </h1>

          <p>
            Create a new password to keep your
            Agrove account secure.
          </p>
        </div>

        <button
          className="back-profile-button"
          onClick={() => navigate("/profile")}
        >
          ← My Profile
        </button>
      </section>


      {/* FORM */}
      <section className="change-password-content">

        <div className="password-form-intro">
          <span>ACCOUNT SECURITY</span>
          <h2>Update your password</h2>
        </div>


        <form
          className="change-password-form"
          onSubmit={handleSubmit}
        >

          <div className="password-form-field">
            <label htmlFor="currentPassword">
              Current Password
            </label>

            <input
              id="currentPassword"
              type="password"
              placeholder="Enter current password"
              required
            />
          </div>


          <div className="password-form-field">
            <label htmlFor="newPassword">
              New Password
            </label>

            <input
              id="newPassword"
              type="password"
              placeholder="Enter new password"
              required
            />
          </div>


          <div className="password-form-field">
            <label htmlFor="confirmPassword">
              Confirm New Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              placeholder="Enter new password again"
              required
            />
          </div>


          <div className="password-note">
            <strong>Password security</strong>
            <p>
              Use a password that is difficult to guess
              and avoid sharing it with anyone.
            </p>
          </div>


          <div className="change-password-actions">

            <button
              type="button"
              className="cancel-profile-button"
              onClick={() => navigate("/profile")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="save-profile-button"
            >
              Update Password →
            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default ChangePassword;