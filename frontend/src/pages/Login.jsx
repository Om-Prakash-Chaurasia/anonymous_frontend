import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axiosInstance from "../utils/axiosInstance";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const emailRegex =
    /^[A-Za-z]{2,}[A-Za-z0-9._]{0,47}@[A-Za-z]{3,}\.[A-Za-z]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;

  const validate = () => {
    const newErrors = {};
    if (!emailRegex.test(email) || email.length < 8 || email.length > 50) {
      newErrors.email =
        "Invalid email, must start with 2+ letters and be 8-50 characters long";
    }

    if (!passwordRegex.test(password)) {
      newErrors.password =
        "Password must be 8-15 characters, include uppercase, lowercase, number & special character";
    }

    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await axiosInstance.post("/user/login", {
        email: email.trim().toLowerCase(),
        password: password.trim(),
      });
      console.log("Login response:", res.data);

      if (res.data?.token) {
        const username = res.data.msg.replace("Welcome! ", "");
        localStorage.setItem("token", res.data.token);
        // localStorage.setItem("username", res.data.user.name);
        localStorage.setItem("username", username);
        navigate("/dashboard");
      } else {
        alert("Login failed: Invalid response from server");
      }
    } catch (error) {
      console.error("Login error: ", error);
      alert(error.response?.data?.msg || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <form
        onSubmit={handleLogin}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-80 transition-colors duration-300"
      >
        <h2 className="text-2xl font-bold  mb-4 text-center text-gray-900 dark:text-gray-100">
          Login
        </h2>

        {/* Email Field */}
        <input
          className="w-full border border-gray-300 dark:border-gray-600 p-2 mb-1 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300 "
          type="email"
          placeholder="Enter your email"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          value={email}
          disabled={loading}
        />

        {errors.email && (
          <p className="text-red-600 dark:text-red-400 text-sm mb-2">
            {errors.email}
          </p>
        )}

        {/* Password Filed */}
        <div className="relative mb-1">
          <input
            className="w-full border border-gray-300 dark:border-gray-600 p-2 mb-1 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300 "
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            value={password}
            disabled={loading}
          />
          <span
            className="absolute right-3 top-3 cursor-pointer text-gray-600 dark:text-gray-300"
            onClick={() => setShowPassword(!showPassword)}
            role="button"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
        {errors.password && (
          <p className="text-red-600 dark:text-red-400 text-sm mb-2">
            {errors.password}
          </p>
        )}

        {/* Forgot Password Link */}
        <p className="text-right text-sm text-blue-600 dark:text-blue-400 cursor-pointer mb-3 hover:underline">
          <Link to="/forgot-password">Forgot Password?</Link>
        </p>

        {/* Login button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          } transition-colors duration-300`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Redirect to Register */}
        <p className=" text-center mt-3 text-sm text-gray-700 dark:text-gray-300">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 dark:text-blue-400">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
