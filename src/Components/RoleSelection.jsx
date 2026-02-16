import React from "react";
import "./RoleSelection.css";
import { Link } from "react-router-dom";

const RoleSelection = () => {
  const handleStudentClick = () => {
    console.log("Student selected");
    // later: navigate to student login
  };

  const handleTeacherClick = () => {
    console.log("Teacher selected");
    // later: navigate to teacher login
  };

  return (
    <div id="roleSelector">
      <div id="roleText">
        <p>
          <abbr title="Are you a Student or a Teacher?">Select Your Role</abbr>:
        </p>
      </div>

      <div id="studentModule" className="spt_role">
        <Link to="/Login">
          <button
            id="studentBtn"
            className="roleBtn"
            onClick={handleStudentClick}
          >
            <abbr title="Are you a Student?">STUDENT</abbr>
          </button>
        </Link>
      </div>

      <div id="teacherModule" className="spt_role">
        <button
          id="teacherBtn"
          className="roleBtn"
          onClick={handleTeacherClick}
        >
          <abbr title="Are you a Teacher?">TEACHER</abbr>
        </button>
      </div>
    </div>
  );
};

export default RoleSelection;
