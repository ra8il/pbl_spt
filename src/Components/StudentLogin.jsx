import React, { useState } from "react";
import { Link } from "react-router-dom";
import eyeClose from "../assets/eye-close.png";
import eyeOpen from "../assets/eye-open.png";
import "./StudentLogin.css";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div id="center-wrapper">
      <div id="student_login">
        <div id="st_login">
          <div id="st_login_text">STUDENT LOGIN</div>

          <br />

          <main>
            <form action="https://httpbin.org/get" method="get">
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
                autoFocus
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

              <br />

              <button type="submit" id="submit_details" className="mybutton">
                Submit
              </button>

              <br />
              <br />

              <label htmlFor="sign_up">New User?</label>
              <Link to="/SignUp">
                <button type="button" id="sign_up" className="mybutton">
                  Create an Account
                </button>
              </Link>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Login;
