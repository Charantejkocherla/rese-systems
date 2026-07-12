import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import api from "../services/api";
function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

 const handleRegister = async (e) => {
  e.preventDefault();

  if (
    !formData.fullName ||
    !formData.email ||
    !formData.password ||
    !formData.confirmPassword
  ) {
    setError("Please fill all fields.");
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  try {
    const response = await api.post("/api/auth/register", {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
    });

    if (response.data.success) {
      setSuccess(response.data.message);

      setTimeout(() => {
        navigate("/");
      }, 2000);
    }
  } catch (err) {
    setError(err.response?.data?.message || "Registration Failed");
  }
};

  return (
    <div className="container">

      <div className="login-box">

        <h1>Rese Systems</h1>

        <p>Create Your Account</p>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <button type="submit">Register</button>

        </form>

        {error && <p className="error">{error}</p>}

        {success && (
          <p
            style={{
              color: "#00ff99",
              marginTop: "15px",
              fontWeight: "bold",
            }}
          >
            {success}
          </p>
        )}

        <p style={{ marginTop: "20px" }}>
          Already have an account?{" "}
          <Link
            to="/"
            style={{
              color: "#00dbde",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Register;