import React, { useState, useEffect, useRef } from "react";
import "./NavBar.css";
import logo from "../assets/SPT_logo.png";
import SideNav from "./SideNav/SideNav";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faMagnifyingGlass,
  faUser,
  faBell,
  faSun,
  faMoon,
  faCircleHalfStroke,
} from "@fortawesome/free-solid-svg-icons";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState("default");

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);

  const inputRef = useRef(null);

  /* NAV */
  const toggleSideNav = () => setIsOpen((prev) => !prev);
  const closeSideNav = () => setIsOpen(false);
  const toggleSearch = () => setSearchOpen((prev) => !prev);

  /* THEME */
  const applyTheme = (mode) => {
    if (mode === "default") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", mode);
    }
    localStorage.setItem("theme", mode);
  };

  const cycleTheme = () => {
    const next =
      theme === "default" ? "light" : theme === "light" ? "dark" : "default";

    setTheme(next);
    applyTheme(next);
  };

  useEffect(() => {
    const saved = localStorage.getItem("theme");

    if (saved) {
      setTheme(saved);
      applyTheme(saved);
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;

      const systemTheme = prefersDark ? "dark" : "light";
      setTheme(systemTheme);
      applyTheme(systemTheme);
    }
  }, []);

  /* UX */
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setIsOpen(false);
        setShowUserMenu(false);
        setShowNotif(false);
      }
    };

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  const toggleUserMenu = () => {
    setShowUserMenu((prev) => !prev);
    setShowNotif(false);
  };

  const toggleNotif = () => {
    setShowNotif((prev) => !prev);
    setShowUserMenu(false);
  };

  return (
    <>
      <div id="navBar">
        {/* LEFT */}
        <div className="leftNavBar">
          <div id="menu" onClick={toggleSideNav}>
            <FontAwesomeIcon icon={faBars} />
          </div>

          <div id="logo">
            <img src={logo} alt="SPT Logo" draggable={false} />
          </div>

          <div id="title">
            <span className="title-small">SPT</span>
            <span className="title-medium">
              <span>STUDENT PERFORMANCE</span>
              <span>TRACKER</span>
            </span>
            <span className="title-large">STUDENT PERFORMANCE TRACKER</span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="rightNavBar">
          {/* SEARCH */}
          <div
            className={`searchWrapper ${searchOpen ? "active" : ""}`}
            onClick={() => setSearchOpen(true)}
          >
            <FontAwesomeIcon icon={faMagnifyingGlass} className="searchIcon" />

            <input
              ref={inputRef}
              type="text"
              placeholder="Search..."
              className="searchInput"
              onClick={(e) => e.stopPropagation()} // prevent closing issues
            />
          </div>

          {/* THEME */}
          <div className="theme-toggle" onClick={cycleTheme}>
            <div className={`toggle-track ${theme}`}>
              <div className="toggle-icons">
                <FontAwesomeIcon icon={faCircleHalfStroke} />
                <FontAwesomeIcon icon={faSun} />
                <FontAwesomeIcon icon={faMoon} />
              </div>
              <div className="toggle-knob"></div>
            </div>
          </div>

          {/* NOTIFICATIONS */}
          <div className="iconBtn" onClick={toggleNotif}>
            <FontAwesomeIcon icon={faBell} />
            {hasUnread && <span className="notif-dot"></span>}

            {showNotif && (
              <div className="notif-dropdown">
                <p>📚 New notes uploaded</p>
                <p>📝 Assignment due tomorrow</p>
                <p>📢 Admin announcement</p>
              </div>
            )}
          </div>

          {/* USER */}
          <div className="iconBtn" onClick={toggleUserMenu}>
            <FontAwesomeIcon icon={faUser} />

            {showUserMenu && (
              <div className="user-dropdown">
                <p>👤 Profile</p>
                <p>❤️ Likes</p>
                <p>📄 Notes</p>
                <p>🎥 Lectures</p>
                <p>📅 Timetable</p>
                <p>👥 Classmates</p>
                <p>🎓 Teachers</p>
                <p>💬 Feedback</p>
                <p>⚙️ Settings</p>
                <hr />
                <p className="logout">🚪 Logout</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {isOpen && <div className="overlay" onClick={closeSideNav}></div>}
      <SideNav isOpen={isOpen} closeSideNav={closeSideNav} />
    </>
  );
};

export default NavBar;
