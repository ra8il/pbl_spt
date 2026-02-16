import React, { useState } from "react";
import { Link } from "react-router-dom";
import eyeClose from "../assets/eye-close.png";
import eyeOpen from "../assets/eye-open.png";
import "./StudentSignUp.css";

const StudentSignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div id="center-wrapper">
      <div id="student_signup">
        <div id="st_signup">
          <div id="st_signup_text">STUDENT SIGN UP</div>

          <br />

          <main>
            <form action="https://httpbin.org/get" method="get">
              <label className="label" htmlFor="fullname_slot">
                Full Name:
              </label>

              <input
                type="text"
                id="fullname_slot"
                className="entry_slot"
                required
                placeholder="Enter your full name..."
                autoFocus
              />

              <label className="label" htmlFor="username_slot">
                Username:
              </label>

              <input
                type="text"
                id="username_slot"
                className="entry_slot"
                autoComplete="on"
                required
                placeholder="Enter your username..."
              />

              <br />

              <div id="password_div">
                <label className="label" htmlFor="password_slot">
                  Password:
                </label>

                <input
                  type={showPassword ? "text" : "password"}
                  id="password_slot"
                  className="entry_slot"
                  required
                  placeholder="Enter your password..."
                />

                <img
                  src={showPassword ? eyeOpen : eyeClose}
                  alt="toggle password visibility"
                  id="eye_close"
                  onClick={() => setShowPassword(!showPassword)}
                />
              </div>

              <button type="submit" id="submit_details" className="mybutton">
                Submit
              </button>
              <br />

              <label htmlFor="sign_in">Existing User?</label>

              <Link to="/Login">
                <button type="button" id="sign_in" className="mybutton">
                  Sign In!
                </button>
              </Link>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
};

export default StudentSignUp;
