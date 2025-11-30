import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { switchUserRole } from "../services/api";   // ✅ use correct API

const Navbar = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user")); // <-- full user object
  const username = user?.username;
  const userRole = user?.role;

  // ======================
  // SWITCH ROLE HANDLER
  // ======================
  const switchRole = async () => {
    try {
      const res = await switchUserRole();
      const newRole = res.data.role;   // backend returns: { role: "employer" }

      // Update localStorage user object
      const updatedUser = { ...user, role: newRole };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      window.location.reload();
    } catch (err) {
      console.log(err);
      alert("Error switching role");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold text-success" to="/">
          JobPortal
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-center">

            {!token ? (
              <>
                <li className="nav-item me-2">
                  <Link className="btn btn-outline-success" to="/register">Register</Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-success" to="/login">Login</Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item me-3">
                  <span className="text-muted">
                    Welcome, <strong>{username}</strong> ({userRole})
                  </span>
                </li>

                {/* ROLE SWITCH BUTTON */}
                <li className="nav-item me-2">
                  <button onClick={switchRole} className="btn btn-secondary">
                    Switch to {userRole === "jobseeker" ? "Employer" : "Job Seeker"}
                  </button>
                </li>

                {/* Show create job only for employers */}
                {userRole === "employer" && (
                  <li className="nav-item me-2">
                    <Link className="btn btn-outline-success" to="/create-job">Create Job</Link>
                  </li>
                )}

                <li className="nav-item">
                  <button onClick={handleLogout} className="btn btn-danger">Logout</button>
                </li>
              </>
            )}

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
