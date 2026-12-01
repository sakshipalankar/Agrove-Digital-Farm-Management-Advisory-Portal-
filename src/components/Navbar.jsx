import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/storage";

function Navbar() {
  const navigate = useNavigate();
  const profile = getProfile();

  return (
    <header className="navbar">

      <div className="logo">
        <div className="logo-text">
          <strong>AGROVE</strong>
          <small>Digital Farm Management</small>
        </div>
      </div>

      <div className="navbar-right">

        <div className="welcome-text">
          Welcome back, <strong>{profile.name}</strong>
        </div>

        <button
          className="navbar-profile"
          onClick={() => navigate("/profile")}
        >
          <span className="profile-icon">○</span>
          <span>Profile</span>
        </button>

      </div>

    </header>
  );
}

export default Navbar;