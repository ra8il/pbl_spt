import React from "react";
import "./Footer.css";

const Footer = ({ className }) => {
  return (
    <footer id="footer" className={className}>
      <div id="col1" className="column">
        <ul className="footerList">
          <li className="listTitle">Main</li>
          <li>Home</li>
          <li>About</li>
          <li>References</li>
          <li>SPT FAQ's</li>
        </ul>
      </div>
      <div id="col2" className="column">
        <ul className="footerList">
          <li className="listTitle">Help & Support</li>
          <li>Contact Us</li>
          <li>Privacy & Terms</li>
          <li>Vision & Mission</li>
          <li>Feedback</li>
        </ul>
      </div>
      <div id="col3" className="column">
        <ul className="footerList">
          <li className="listTitle">Social Media</li>
          <li>YouTube</li>
          <li>Instagram</li>
          <li>LinkedIn</li>
          <li>Twitter - X</li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
