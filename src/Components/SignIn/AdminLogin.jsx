import React, { useState } from "react";
import { Link } from "react-router-dom";
import eyeClose from "../../assets/eye-close.png";
import eyeOpen from "../../assets/eye-open.png";
import "./AdminLogin.css";

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [use2FA, setUse2FA] = useState(false);

  return (
    <div id="center-wrapper">
      <div className="signup-card admin-card">
        {/* HEADER */}
        <div className="signup-header">ADMIN ACCESS</div>

        <form className="signup-form">
          {/* ADMIN ID */}
          <label>Admin ID</label>
          <input type="text" placeholder="Enter Admin ID" required />

          {/* SECURITY KEY */}
          <label>Security Key</label>
          <input type="text" placeholder="Enter Admin Key" required />

          {/* PASSWORD */}
          <label>Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter secure password"
              required
            />
            <img
              src={showPassword ? eyeOpen : eyeClose}
              alt=""
              onClick={() => setShowPassword(!showPassword)}
            />
          </div>

          {/* 2FA TOGGLE */}
          <div className="toggle-2fa">
            <span>Enable 2FA</span>
            <div
              className={`switch ${use2FA ? "active" : ""}`}
              onClick={() => setUse2FA(!use2FA)}
            >
              <div className="knob"></div>
            </div>
          </div>

          {/* OTP FIELD */}
          {use2FA && (
            <>
              <label>Verification Code</label>
              <input
                type="text"
                placeholder="Enter 6-digit OTP"
                maxLength={6}
              />
            </>
          )}

          {/* OPTIONS */}
          <div className="options-row">
            <label className="remember">
              <input type="checkbox" />
              Trust this device
            </label>

            <span className="forgot">Recover Access</span>
          </div>

          {/* BUTTON */}
          <button type="submit" className="btn primary admin-btn">
            Secure Login
          </button>

          {/* LINK */}
          <Link to="/AdminSignUp" className="login-link">
            Request Admin Access
          </Link>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
