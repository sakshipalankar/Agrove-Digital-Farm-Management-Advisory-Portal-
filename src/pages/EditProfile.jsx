import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, saveProfile } from "../services/storage";

function EditProfile() {
  const navigate = useNavigate();
  const profile = getProfile();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Blank fields keep their current value
    saveProfile({
      name: name.trim() || profile.name,
      email: email.trim() || profile.email,
      phone: phone.trim() || profile.phone,
    });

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
              placeholder="e.g. Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>


          <div className="profile-form-field">
            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="e.g. example@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>


          <div className="profile-form-field">
            <label htmlFor="phone">
              Phone Number
            </label>

            <input
              id="phone"
              type="tel"
              placeholder="e.g. +91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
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