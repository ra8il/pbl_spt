import React, { useState } from "react";
import { Link } from "react-router-dom";
import eyeClose from "../../assets/eye-close.png";
import eyeOpen from "../../assets/eye-open.png";
import "./StudentLogin.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div id="center-wrapper">
      <div className="login-card">
        {/* HEADER */}
        <div className="login-header">STUDENT SIGN IN</div>

        <form className="login-form">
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

          {/* BUTTON */}
          <button type="submit" className="primary-btn">
            Sign In
          </button>

          {/* SIGNUP */}
          <p className="bottom-text">New user?</p>

          <Link to="/SignUp" className="secondary-btn">
            Create Account
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Login;
