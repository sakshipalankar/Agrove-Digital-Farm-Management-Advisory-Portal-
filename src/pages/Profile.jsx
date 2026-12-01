import { getProfile } from "../services/storage";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const profile = getProfile();

  return (
    <div className="profile-page">

      {/* HEADER */}
      <section className="profile-header">
        <div>
          <div className="profile-label">MY PROFILE</div>

          <h1>
            Your account,
            <span>your details.</span>
          </h1>

          <p>
            View and manage the information connected
            to your Agrove account.
          </p>
        </div>
      </section>


      {/* PROFILE MAIN */}
      <section className="profile-main">

        {/* PROFILE INTRO */}
        <div className="profile-main-heading">
          <div>
            <span>ACCOUNT INFORMATION</span>
            <h2>Profile details</h2>
          </div>

          <div className="profile-status">
            ACTIVE ACCOUNT
          </div>
        </div>


        {/* PROFILE INFORMATION */}
        <div className="profile-information">

          <div className="profile-info-box">
            <span>FULL NAME</span>
            <strong>{profile.name}</strong>
          </div>

          <div className="profile-info-box">
            <span>EMAIL ADDRESS</span>
            <strong>{profile.email}</strong>
          </div>

          <div className="profile-info-box">
            <span>PHONE NUMBER</span>
            <strong>{profile.phone}</strong>
          </div>

          <div className="profile-info-box">
            <span>ACCOUNT TYPE</span>
            <strong>Farmer</strong>
          </div>

        </div>


        {/* ACCOUNT SETTINGS */}
        <div className="profile-settings">

          <div className="profile-settings-heading">
            <div>
              <span>ACCOUNT SETTINGS</span>
              <h2>Manage your account</h2>
            </div>
          </div>


          {/* EDIT PROFILE */}
          <div className="profile-setting-row">

            <div>
              <h3>Edit Profile</h3>

              <p>
                Update your personal account information.
              </p>
            </div>

            <button
              className="profile-action-button"
              onClick={() => navigate("/edit-profile")}
            >
              Edit Profile →
            </button>

          </div>


          {/* CHANGE PASSWORD */}
          <div className="profile-setting-row">

            <div>
              <h3>Change Password</h3>

              <p>
                Keep your account secure with a new password.
              </p>
            </div>

            <button
              className="profile-action-button"
              onClick={() => navigate("/change-password")}
            >
              Change Password →
            </button>

          </div>

        </div>


        {/* LOGOUT */}
        <div className="profile-logout-section">

          <div>
            <span>SESSION</span>

            <h2>Ready to leave?</h2>
          </div>

          <button
            className="profile-logout-button"
            onClick={() => navigate("/login")}
          >
            Log Out
          </button>

        </div>

      </section>

    </div>
  );
}

export default Profile;