import React, { useState } from "react";
import TeacherHero from "../Components/HeroSection/TeacherHero";
import "./TeacherDashboard.css";

const classesData = [
  {
    id: 1,
    subject: "Web Development",
    section: "BCA - A",
    students: 52,
    progress: 78,
  },
  {
    id: 2,
    subject: "Data Structures",
    section: "BCA - B",
    students: 48,
    progress: 64,
  },
  {
    id: 3,
    subject: "Operating Systems",
    section: "BCA - A",
    students: 50,
    progress: 85,
  },
  { id: 4, subject: "DBMS", section: "BCA - C", students: 45, progress: 72 },
];

const TeacherDashboard = () => {
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");

  /* FILTER + SORT */
  let filtered = classesData.filter((c) =>
    c.subject.toLowerCase().includes(search.toLowerCase()),
  );

  if (sortType === "progress") {
    filtered.sort((a, b) => b.progress - a.progress);
  } else if (sortType === "students") {
    filtered.sort((a, b) => b.students - a.students);
  }

  return (
    <div className="teacher-dashboard">
      {/* HERO */}
      <TeacherHero />

      {/* CONTROLS */}
      <div className="dashboard-controls">
        <input
          type="text"
          placeholder="Search subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSortType(e.target.value)}>
          <option value="">Sort</option>
          <option value="progress">By Progress</option>
          <option value="students">By Students</option>
        </select>
      </div>

      {/* MAIN LAYOUT */}
      <div className="dashboard-body">
        {/* LEFT - CLASSES */}
        <div className="class-section">
          <div className="section-title">
            <span></span>
            <h2>Your Classes</h2>
          </div>

          <div className="class-grid">
            {filtered.map((cls) => (
              <div className="class-card" key={cls.id}>
                <div className="class-header">
                  <h3>{cls.subject}</h3>
                  <span>{cls.section}</span>
                </div>

                <div className="class-body">
                  <p>
                    <strong>{cls.students}</strong> Students
                  </p>

                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${cls.progress}%` }}
                    ></div>
                  </div>

                  <p className="progress-text">{cls.progress}% Completed</p>
                </div>

                <div className="class-footer">
                  <button>Open</button>
                  <button className="secondary">Manage</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT - SMART PANEL */}
        <div className="smart-panel">
          {/* TASKS */}
          <div className="panel-card">
            <h4>📅 Tasks</h4>
            <ul>
              <li>Upload Assignment - Web Dev</li>
              <li>Check Attendance - BCA A</li>
              <li>Prepare Notes - DBMS</li>
            </ul>
          </div>

          {/* REMINDERS */}
          <div className="panel-card">
            <h4>🔔 Reminders</h4>
            <ul>
              <li>Meeting at 2 PM</li>
              <li>Submit internal marks</li>
            </ul>
          </div>

          {/* NOTICES */}
          <div className="panel-card">
            <h4>📢 Department Notices</h4>
            <ul>
              <li>Exam schedule updated</li>
              <li>Faculty meeting Friday</li>
            </ul>
          </div>
        </div>
      </div>

      {/* FLOATING CHAT */}
      <div className="chat-fab">💬</div>
    </div>
  );
};

export default TeacherDashboard;
