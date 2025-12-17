import React, { useState } from "react";
import "./SignupForm.css";

const SignupForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Validate on input change
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let errorMsg = "";
    let successMsg = false;

    switch (name) {
      case "username":
        if (!value.trim()) errorMsg = "Username cannot be empty";
        else successMsg = true;
        break;

      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value.trim()) errorMsg = "Email cannot be empty";
        else if (!emailRegex.test(value)) errorMsg = "Invalid email format";
        else successMsg = true;
        break;

      case "password":
        const passRegex =
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!value.trim()) errorMsg = "Password cannot be empty";
        else if (!passRegex.test(value))
          errorMsg =
            "Password must include uppercase, lowercase, number, special char & 8+ length";
        else successMsg = true;
        break;

      case "confirmPassword":
        if (!value.trim()) errorMsg = "Confirm password cannot be empty";
        else if (value !== formData.password)
          errorMsg = "Passwords do not match";
        else successMsg = true;
        break;

      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
    setSuccess((prev) => ({ ...prev, [name]: successMsg }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate all fields before submitting
    Object.keys(formData).forEach((field) => validateField(field, formData[field]));

    const hasErrors = Object.values(errors).some((err) => err !== "");
    const allFilled = Object.values(formData).every((val) => val !== "");

    if (!hasErrors && allFilled) {
      alert("Signup Successful 🎉");
    } else {
      alert("Please fix errors before submitting!");
    }
  };

  return (
    <div className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Signup Form</h2>

        {/* USERNAME */}
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            name="username"
            placeholder="Enter username"
            value={formData.username}
            onChange={handleChange}
          />
          {errors.username && <p className="error">{errors.username}</p>}
          {success.username && <span className="success">✔</span>}
        </div>

        {/* EMAIL */}
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
          {success.email && <span className="success">✔</span>}
        </div>

        {/* PASSWORD */}
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error">{errors.password}</p>}
          {success.password && <span className="success">✔</span>}
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <p className="error">{errors.confirmPassword}</p>
          )}
          {success.confirmPassword && <span className="success">✔</span>}
        </div>

        <button
          type="submit"
          disabled={
            !Object.values(success).every((val) => val === true)
          }
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignupForm;
