import React, { useState } from "react";
import { Link } from "react-router-dom";
import eyeOpen from "../../assets/eye-open.png";
import eyeClose from "../../assets/eye-close.png";
import "./AdminSignUp.css";

const AdminSignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [role, setRole] = useState("Admin");
  const [otpSent, setOtpSent] = useState(false);
  const [inviteCode, setInviteCode] = useState("");

  const passwordsMatch = password === confirmPassword;

  /* 🔐 PASSWORD STRENGTH */
  const getStrength = () => {
    if (password.length > 10) return "Strong";
    if (password.length > 6) return "Medium";
    return "Weak";
  };

  return (
    <div id="center-wrapper">
      <div className="signup-card admin">
        <div className="signup-header">ADMIN SIGN UP</div>

        <form className="signup-form">
          {/* BASIC INFO */}
          <div className="section">
            <div className="section-title">Identity</div>

            <label>Full Name</label>
            <input type="text" placeholder="Enter full name" required />

            <label>Username</label>
            <input type="text" placeholder="Choose username" required />
          </div>

          {/* INSTITUTION */}
          <div className="section">
            <div className="section-title">Institution</div>

            <label>Institution Name</label>
            <input type="text" placeholder="School / College" required />

            <label>Admin Invite Code</label>
            <input
              type="text"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              placeholder="Enter secure invite code"
              required
            />
          </div>

          {/* ROLE */}
          <div className="section">
            <div className="section-title">Role Access</div>

            <div className="role-toggle">
              <button
                type="button"
                className={role === "Admin" ? "active" : ""}
                onClick={() => setRole("Admin")}
              >
                Admin
              </button>

              <button
                type="button"
                className={role === "SuperAdmin" ? "active" : ""}
                onClick={() => setRole("SuperAdmin")}
              >
                Super Admin
              </button>
            </div>
          </div>

          {/* EMAIL + OTP */}
          <div className="section">
            <div className="section-title">Verification</div>

            <label>Email</label>
            <input type="email" placeholder="admin@email.com" required />

            {!otpSent ? (
              <button
                type="button"
                className="otp-btn"
                onClick={() => setOtpSent(true)}
              >
                Send OTP
              </button>
            ) : (
              <input type="text" placeholder="Enter OTP" />
            )}
          </div>

          {/* PASSWORD */}
          <div className="section">
            <div className="section-title">Security</div>

            <label>Password</label>
            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create strong password"
                required
              />
              <img
                src={showPassword ? eyeOpen : eyeClose}
                onClick={() => setShowPassword(!showPassword)}
                alt=""
              />
            </div>

            <div className={`strength ${getStrength().toLowerCase()}`}>
              Strength: {getStrength()}
            </div>

            <label>Confirm Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              required
            />

            {confirmPassword && (
              <div className={passwordsMatch ? "match ok" : "match error"}>
                {passwordsMatch
                  ? "Passwords match ✓"
                  : "Passwords do not match"}
              </div>
            )}
          </div>

          {/* WARNING */}
          <div className="security-warning">
            ⚠️ Admin access grants control over student & teacher data.
          </div>

          {/* BUTTONS */}
          <div className="btn-row">
            <button type="reset" className="btn reset">
              Reset
            </button>

            <button type="submit" className="btn primary">
              Create Admin Account
            </button>
          </div>

          <Link to="/AdminLogin" className="login-link">
            Already an admin? Sign In
          </Link>
        </form>
      </div>
    </div>
  );
};

export default AdminSignUp;
