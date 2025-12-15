import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("Email: ", email, "Password : ", password);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold  mb-4 text-center text-gray-900 dark:text-gray-100">
        Login
      </h2>

      <div>
        <form
          onSubmit={handleLogin}
          className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg w-80 transition-colors duration-300"
        >
          <input
            className="w-full border border-gray-300 dark:border-gray-600 p-2 mb-1 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300 "
            type="email"
            placeholder="Enter your email"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            value={email}
            // disabled={loading}
          />

          <input
            className="w-full border border-gray-300 dark:border-gray-600 p-2 mb-1 rounded bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300 "
            type="password"
            placeholder="Enter your password"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            value={password}
          />

          <button
            type="submit"
            className={`w-full py-2 rounded text-white ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            }`}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
