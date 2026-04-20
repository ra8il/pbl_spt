import React from "react";
import "./RoleSelection.css";
import { Link } from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserGraduate,
  faChalkboardUser,
  faUserShield,
} from "@fortawesome/free-solid-svg-icons";

const RoleSelection = () => {
  return (
    <div id="roleSelector">
      {/* TITLE */}
      <div id="roleText">
        <h1>Select Your Role</h1>
        <p>Access your personalized dashboard</p>
      </div>

      {/* ROLES */}
      <div className="role-group">
        {/* STUDENT */}
        <Link to="/SignUp" className="role-card student">
          <div className="role-icon">
            <FontAwesomeIcon icon={faUserGraduate} />
          </div>

          <div className="role-content">
            <h2>Student</h2>
            <p>Track performance, access notes & grow</p>
          </div>
        </Link>

        {/* TEACHER */}
        <Link to="/TeacherSignUp" className="role-card teacher">
          <div className="role-icon">
            <FontAwesomeIcon icon={faChalkboardUser} />
          </div>

          <div className="role-content">
            <h2>Teacher</h2>
            <p>Manage classes, upload notes & guide students</p>
          </div>
        </Link>
      </div>

      {/* ADMIN (IMPROVED VISIBILITY) */}
      <div className="admin-access">
        <Link to="/AdminLogin" className="admin-link">
          <FontAwesomeIcon icon={faUserShield} />
          <span>Admin?</span>
        </Link>
      </div>
    </div>
  );
};

export default RoleSelection;
