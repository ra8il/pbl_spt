import React from "react";
import "./SideNav.css";

const SideNav = ({ isOpen, closeSideNav }) => {
  return (
    <div className={`sideNavBar ${isOpen ? "active" : ""}`}>
      <div className="sideNavContent">
        {/* ===== MAIN ===== */}
        <p className="nav-section">MAIN</p>
        <ul>
          <li>
            <a href="/Student" onClick={closeSideNav}>
              🏠 Dashboard
            </a>
          </li>

          <li>
            <a href="/Attendance" onClick={closeSideNav}>
              📊 Attendance
            </a>
          </li>

          <li>
            <a href="/Notes" onClick={closeSideNav}>
              📚 Notes
            </a>
          </li>

          <li>
            <a href="/Pomodoro" onClick={closeSideNav}>
              ⏳ Pomodoro
            </a>
          </li>
        </ul>

        {/* ===== TOOLS ===== */}
        <p className="nav-section">TOOLS</p>
        <ul>
          <li>
            <a href="/AttendanceCalc" onClick={closeSideNav}>
              🧮 Attendance Calculator
            </a>
          </li>

          <li>
            <a href="/NotesUpload" onClick={closeSideNav}>
              ⬆️ Upload Notes
            </a>
          </li>
        </ul>

        {/* ===== ACCOUNT ===== */}
        <p className="nav-section">ACCOUNT</p>
        <ul>
          <li>
            <a href="/Profile" onClick={closeSideNav}>
              👤 Profile
            </a>
          </li>

          <li>
            <a href="/Settings" onClick={closeSideNav}>
              ⚙️ Settings
            </a>
          </li>
        </ul>

        {/* ===== ADMIN ===== */}
        <p className="nav-section subtle">ADMIN</p>
        <ul>
          <li>
            <a href="/AdminDashboard" onClick={closeSideNav}>
              🛡️ Admin Panel
            </a>
          </li>

          <li>
            <a href="/ManageUsers" onClick={closeSideNav}>
              🧑‍💼 Manage Users
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default SideNav;
