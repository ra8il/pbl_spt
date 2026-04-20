import React, { useState } from "react";
import { Link } from "react-router-dom";
import eyeClose from "../../assets/eye-close.png";
import eyeOpen from "../../assets/eye-open.png";
import "./TeacherLogin.css";

const TeacherLogin = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div id="center-wrapper">
      <div className="signup-card">
        {/* HEADER */}
        <div className="signup-header">TEACHER SIGN IN</div>

        <form className="signup-form">
          {/* USERNAME */}
          <label>Username</label>
          <input type="text" placeholder="Enter your username" required />

          {/* PASSWORD */}
          <label>Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              required
            />
            <img
              src={showPassword ? eyeOpen : eyeClose}
              alt=""
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          {/* OPTIONS */}
          <div className="options-row">
            <label className="remember">
              <input type="checkbox" />
              Remember me
            </label>

            <span className="forgot">Forgot?</span>
          </div>

          {/* BUTTON */}
          <button type="submit" className="btn primary">
            Sign In
          </button>

          {/* SIGNUP */}
          <Link to="/TeacherSignUp" className="login-link">
            New teacher? Create account
          </Link>
        </form>
      </div>
    </div>
  );
};

export default TeacherLogin;
