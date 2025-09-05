// src/components/SignupForm.js
import React, { useState } from "react";
import "./SignupForm.css"; // optional styling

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

    // validate on change
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let errorMsg = "";
    let successMsg = false;

    switch (name) {
      case "username":
        if (!value.trim()) errorMsg = "Username is required";
        else successMsg = true;
        break;

      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) errorMsg = "Email is required";
        else if (!emailRegex.test(value)) errorMsg = "Invalid email format";
        else successMsg = true;
        break;

      case "password":
        const strongPass =
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;
        if (!value) errorMsg = "Password is required";
        else if (!strongPass.test(value))
          errorMsg =
            "Password must be 8+ chars with uppercase, lowercase, number, special char";
        else successMsg = true;
        break;

      case "confirmPassword":
        if (!value) errorMsg = "Please confirm your password";
        else if (value !== formData.password) errorMsg = "Passwords do not match";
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

    // validate all fields
    Object.keys(formData).forEach((key) => validateField(key, formData[key]));

    const hasErrors = Object.values(errors).some((err) => err !== "");
    if (!hasErrors && Object.values(success).every((s) => s === true)) {
      alert("Signup successful ✅");
    } else {
      alert("Please fix the errors ❌");
    }
  };

  return (
    <div className="signup-container">
      <form onSubmit={handleSubmit} className="signup-form">
        <h2>Signup</h2>

        {/* Username */}
        <div className="form-group">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
          />
          {errors.username && <p className="error">{errors.username}</p>}
          {success.username && <p className="success">✓ Looks good</p>}
        </div>

        {/* Email */}
        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
          {success.email && <p className="success">✓ Valid email</p>}
        </div>

        {/* Password */}
        <div className="form-group">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error">{errors.password}</p>}
          {success.password && <p className="success">✓ Strong password</p>}
        </div>

        {/* Confirm Password */}
        <div className="form-group">
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
          {success.confirmPassword && <p className="success">✓ Passwords match</p>}
        </div>

        <button type="submit" className="submit-btn">Sign Up</button>
      </form>
    </div>
  );
};

export default SignupForm;
