import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <>
      <div id="footer">
        <div id="col1" className="column">
          <ul id="lis1" className="footerList">
            <li>Home</li>
            <li>About</li>
            <li>References</li>
            <li>Products</li>
            <li>SPT FAQ's</li>
          </ul>
        </div>
        <div id="col2" className="column">
          <ul id="lis2" className="footerList">
            <h4>Help and Suppport</h4>
            <li>Contact Us</li>
            <li>Privacy and terms</li>
            <li>Vision & Mission</li>
            <li>Feedback</li>
          </ul>
        </div>
        <div id="col3" className="column">
          <ul id="lis3" className="footerList">
            <h4>Social Media</h4>
            <li>YouTube</li>
            <li>Facebook</li>
            <li>Instagram</li>
            <li>LinkedIn</li>
            <li>Twitter - X</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Footer;
