import { useNavigate } from "react-router-dom";

function EditProfile() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/profile");
  };

  return (
    <div className="edit-profile-page">

      {/* HEADER */}
      <section className="edit-profile-header">
        <div>
          <div className="edit-profile-label">
            EDIT PROFILE
          </div>

          <h1>
            Update your
            <span>profile.</span>
          </h1>

          <p>
            Update your personal information connected
            to your Agrove account.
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
      <section className="edit-profile-content">

        <div className="profile-form-intro">
          <span>ACCOUNT INFORMATION</span>
          <h2>Update your details</h2>
        </div>


        <form
          className="edit-profile-form"
          onSubmit={handleSubmit}
        >

          <div className="profile-form-field">
            <label htmlFor="fullName">
              Full Name
            </label>

            <input
              id="fullName"
              type="text"
              defaultValue="Farmer"
              required
            />
          </div>


          <div className="profile-form-field">
            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              defaultValue="farmer@example.com"
              required
            />
          </div>


          <div className="profile-form-field">
            <label htmlFor="phone">
              Phone Number
            </label>

            <input
              id="phone"
              type="tel"
              defaultValue="+91 XXXXX XXXXX"
            />
          </div>


          <div className="profile-form-field">
            <label htmlFor="accountType">
              Account Type
            </label>

            <input
              id="accountType"
              type="text"
              value="Farmer"
              readOnly
            />
          </div>


          <div className="edit-profile-actions">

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
              Save Changes →
            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default EditProfile;