import React, { useState } from "react";
import { Link } from "react-router-dom";
import eyeOpen from "../../assets/eye-open.png";
import eyeClose from "../../assets/eye-close.png";
import "./TeacherSignUp.css";

const TeacherSignUp = () => {
  const [isPhone, setIsPhone] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordsMatch = password === confirmPassword;

  return (
    <div id="center-wrapper">
      <div className="signup-card">
        {/* HEADER */}
        <div className="signup-header">TEACHER SIGN UP</div>

        <form className="signup-form">
          {/* NAME */}
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" required />

          {/* USERNAME */}
          <label>Username</label>
          <input type="text" placeholder="Choose a username" required />

          {/* INSTITUTION */}
          <label>Institution</label>
          <input type="text" placeholder="School / College name" required />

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
            <div className="phone-box">
              <span>+91</span>
              <input type="tel" placeholder="Enter phone number" required />
            </div>
          ) : (
            <input type="email" placeholder="example@email.com" required />
          )}

          {/* PASSWORD */}
          <label>Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create password"
              required
            />
            <img
              src={showPassword ? eyeOpen : eyeClose}
              alt=""
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          {/* CONFIRM */}
          <label>Confirm Password</label>
          <input
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm password"
            required
          />

          {/* MATCH */}
          {confirmPassword && (
            <div className={passwordsMatch ? "match ok" : "match error"}>
              {passwordsMatch ? "Passwords match ✓" : "Passwords do not match"}
            </div>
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

          {/* LOGIN */}
          <Link to="/TeacherLogin" className="login-link">
            Already have an account? Sign In
          </Link>
        </form>
      </div>
    </div>
  );
};

export default TeacherSignUp;
