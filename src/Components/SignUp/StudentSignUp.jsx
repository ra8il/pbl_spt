import React, { useState } from "react";
import { Link } from "react-router-dom";
import eyeClose from "../../assets/eye-close.png";
import eyeOpen from "../../assets/eye-open.png";
import "./StudentSignUp.css";

const StudentSignUp = () => {
  const [isPhone, setIsPhone] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordsMatch = password === confirmPassword;

  return (
    <div id="center-wrapper">
      <div className="signup-card">
        {/* HEADER CAPSULE (INSIDE CARD) */}
        <div className="signup-header">STUDENT SIGN UP</div>

        <form className="signup-form">
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" required />

          <label>Username</label>
          <input type="text" placeholder="Choose username" required />

          {/* TOGGLE */}
          <div className="toggle-wrapper">
            <button
              type="button"
              className={isPhone ? "active" : ""}
              onClick={() => setIsPhone(true)}
            >
              Phone
            </button>

            <button
              type="button"
              className={!isPhone ? "active" : ""}
              onClick={() => setIsPhone(false)}
            >
              Email
            </button>
          </div>

          {/* CONTACT */}
          {isPhone ? (
            <div id="phone-box">
              <span>+91</span>
              <input type="tel" placeholder="Enter phone number" required />
            </div>
          ) : (
            <input type="email" placeholder="Enter email" required />
          )}

          {/* PASSWORD */}
          <label>Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
            <img
              src={showPassword ? eyeOpen : eyeClose}
              onClick={() => setShowPassword(!showPassword)}
              alt=""
            />
          </div>

          {/* CONFIRM */}
          <label>Confirm Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              required
            />
            <img
              src={showPassword ? eyeOpen : eyeClose}
              onClick={() => setShowPassword(!showPassword)}
              alt=""
            />
          </div>

          {confirmPassword && (
            <p className={passwordsMatch ? "match ok" : "match error"}>
              {passwordsMatch ? "Passwords match ✓" : "Passwords do not match"}
            </p>
          )}

          {/* BUTTONS */}
          <div className="btn-row">
            <button type="reset" className="btn reset">
              Reset
            </button>
            <button type="submit" className="btn primary">
              Create Account
            </button>
          </div>

          <Link to="/Login" className="login-link">
            Already have an account? Sign in
          </Link>
        </form>
      </div>
    </div>
  );
};

export default StudentSignUp;
