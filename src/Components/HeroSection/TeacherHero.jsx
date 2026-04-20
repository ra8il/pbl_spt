import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./TeacherHero.css";

const TeacherHero = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="teacher-hero-wrapper">
      <div className="teacher-hero-card">
        {/* LEFT PANEL */}
        <div className={`teacher-left ${expanded ? "expanded" : ""}`}>
          <div className="teacher-main">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
              alt=""
              className="teacher-avatar"
            />

            <div className="teacher-text">
              <h2>PROF. ARJUN MEHTA</h2>
              <p>ID: TCH98234</p>
              <p>Computer Science Dept.</p>
            </div>
          </div>

          {/* STATUS */}
          <div className="teacher-status">
            <span>📅 Classes Today: 3</span>
            <span>📘 Subjects: 5</span>
          </div>

          {/* TOGGLE */}
          <button className="toggle-btn" onClick={() => setExpanded(!expanded)}>
            {expanded ? "Less Details ↑" : "More Details ↓"}
          </button>

          {/* EXTRA */}
          <div className={`teacher-extra ${expanded ? "show" : ""}`}>
            <p>Email: arjun@college.edu</p>
            <p>Phone: +91 9999999999</p>
            <p>Experience: 8 Years</p>
            <p>Office: Block B • Room 204</p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="teacher-right">
          <div className="hero-heading">
            <h3>Control your classroom.</h3>
            <span>Everything you need, one place.</span>
          </div>

          <div className="action-grid">
            <Link to="/Attendance">
              <button>Attendance</button>
            </Link>
            <button>Assignments</button>
            <button>Class Notes</button>
            <button>Course Progress</button>
            <button className="primary">Upload +</button>
            <button className="secondary">+ Create Class</button>
          </div>
        </div>

        {/* GLARE EFFECT */}
        <div className="glare"></div>
      </div>
    </div>
  );
};

export default TeacherHero;
