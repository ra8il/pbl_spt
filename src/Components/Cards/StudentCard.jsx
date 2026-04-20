import React, { useState } from "react";
import "./StudentCard.css";

const StudentCard = ({ subject, attendance, marks, faculty }) => {
  const [expanded, setExpanded] = useState(false);

  const getAttendanceColor = () => {
    if (attendance >= 85) return "#2e7d32"; // green
    if (attendance >= 75) return "#f9a825"; // amber
    return "#c62828"; // red
  };

  return (
    <div className={`student-card ${expanded ? "expanded" : ""}`}>
      {/* FLOATING FLAG BUTTON */}
      <button className="expand-flag" onClick={() => setExpanded(!expanded)}>
        {expanded ? "−" : "+"}
      </button>

      {/* HEADER */}
      <div className="card-header">
        <span className="subject-tag">{subject}</span>
      </div>

      {/* METRICS */}
      <div className="metrics">
        <div className="metric">
          <p className="label">Attendance</p>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${attendance}%`,
                background: getAttendanceColor(),
              }}
            />
          </div>

          <p className="value">{attendance}%</p>
        </div>

        <div className="metric">
          <p className="label">Avg. Marks</p>
          <p className="value highlight">{marks}/100</p>
        </div>
      </div>

      {/* EXPANDABLE DETAILS */}
      <div className={`extra ${expanded ? "show" : ""}`}>
        <p>Faculty: {faculty}</p>
        <p>Assignments: 5 pending</p>
        <p>Last Updated: 2 days ago</p>
      </div>

      {/* FOOTER */}
      <div className="card-footer">
        <p className="faculty">Prof. {faculty}</p>
        <button className="view-btn">View Reports</button>
      </div>
    </div>
  );
};

export default StudentCard;
