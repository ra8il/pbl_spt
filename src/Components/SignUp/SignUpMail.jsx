import React from "react";

const SignUpMail = () => {
  return (
    <div className="form-row">
      <label className="label" htmlFor="mail">
        Email:
      </label>

      <div className="phone-wrapper">
        <span className="country-code">@</span>
        <input
          type="email"
          id="mail"
          name="mail"
          required
          placeholder="example@email.com"
        />
      </div>
    </div>
  );
};

export default SignUpMail;
