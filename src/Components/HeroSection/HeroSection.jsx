import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./HeroSection.css";

const HeroSection = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="hero-container">
      <div className="hero-card">
        {/* LEFT */}
        <div className={`hero-left ${expanded ? "expanded" : ""}`}>
          <div className="student-main">
            <img
              src="https://cdn-icons-png.flaticon.com/512/153/153629.png"
              alt=""
              className="student-avatar"
            />

            <div className="student-text">
              <h2>SIDDHANSH JAIN</h2>
              <p>TCA2468573</p>
              <p>BCA • SECTION A</p>
            </div>
          </div>

          <button
            className="toggle-details-btn"
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? "Hide Details ↑" : "View Details ↓"}
          </button>

          <div className={`extra-details ${expanded ? "show" : ""}`}>
            <p>Email: siddhansh@email.com</p>
            <p>Phone: +91 9876543210</p>
            <p>Semester: 4</p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="hero-right">
          <div className="hero-heading">
            <h3>Your Academic Space</h3>
            <span>Everything you need, in one place</span>
          </div>

          <div className="action-buttons">
            <Link to="/Attendance">
              <button>Attendance</button>
            </Link>
            <button>Assignments</button>
            <button>Class Notes</button>
            <button>Progress</button>
            <button className="upload-btn">Upload</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
