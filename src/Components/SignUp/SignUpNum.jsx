import React from "react";

const SignUpNum = () => {
  return (
    <>
      <div className="form-row">
        <label className="label" htmlFor="phone">
          Phone Number:
        </label>

        <div className="phone-wrapper">
          <span className="country-code">+91</span>

          <input
            type="tel"
            id="phone"
            name="phone"
            className="phone-input"
            pattern="[6-9][0-9]{9}"
            maxLength="10"
            required
            placeholder="Enter Your Number"
          />
        </div>
      </div>
    </>
  );
};

export default SignUpNum;
