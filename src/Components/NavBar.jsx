import React from "react";
import "./NavBar.css";
import logo from "../assets/SPT_logo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faMagnifyingGlass,
  faUser,
  faBell,
} from "@fortawesome/free-solid-svg-icons";

const NavBar = () => {
  return (
    <>
      <div id="navBar">
        <div className="leftNavBar">
          <div id="menu" className="lefttNavComponent">
            <FontAwesomeIcon icon={faBars} id="menuIcon" />
          </div>
          <div id="logo">
            <img src={logo} alt="" />
          </div>
          <span id="title">
            <span className="full">STUDENT PERFORMANCE TRACKER</span>
            <span className="short">
              STUDENT PERFORMANCE <br />
              TRACKER
            </span>
            <span className="u_short">SPT</span>
          </span>
        </div>
        <div className="rightNavBar">
          <div id="search" className="rightNavComponent">
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </div>
          <div id="btn" className="rightNavComponent">
            <FontAwesomeIcon icon={faBell} />
          </div>
          <div id="btn2" className="rightNavComponent">
            <FontAwesomeIcon icon={faUser} />
          </div>
        </div>
      </div>
    </>
  );
};

export default NavBar;
