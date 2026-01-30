// LoginPage.js

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Login } from "../auth/authAPI";

export default function login() {
  // 1️⃣ Get navigate function to move between pages
  const navigate = useNavigate();

  // 2️⃣ Create state to store form data (email & password)
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // 3️⃣ Create state to store error messages
  const [error, seterror] = useState("");

  // 4️⃣ Update form state when user types
  const handleChange = (e) => {
    // Copy old form and update only the input that changed
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 5️⃣ Handle form submission (when user clicks login)
  const handleSubmit = async (e) => {
    // Stop page from refreshing
    e.preventDefault();

    try {
      // Send form data (email & password) to backend
      const res = await Login(form);

      // Save the returned token in localStorage
      // setAuth(res.token);
      // console.log("Login successful, token saved.");


        // localStorage.setItem("token", JSON.stringify(res.data));becasue this line why undefine token
        
        console.log("Login successful, token saved.");

      // Go to home page (replace current page)
      navigate("/", { replace: true });
    } catch (err) {
      // If login fails, show error message
     const message = err.response?.data?.message || "Something went wrong";
  seterror(message);
    }
  };

  return (
   // Main container: full screen, centered, dark background with a subtle radial gradient for depth
<div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4 relative overflow-hidden">
  {/* Subtle Background Radial Gradient Effect (for extra cool points) */}
  <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 dark:opacity-30">
    <div className="w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl absolute top-10 -left-20 animate-pulse"></div>
    <div className="w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl absolute bottom-10 -right-20 animate-pulse animation-delay-5000"></div>
  </div>

  {/* Card container: More rounded corners, distinctive border, and elevated shadow */}
  <div className="w-full max-w-sm bg-white dark:bg-gray-800 backdrop-blur-sm bg-opacity-90 dark:bg-opacity-90 rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xl p-8 space-y-8 relative z-10 transform hover:scale-[1.01] transition duration-300">
    
    <div className="text-center">
      <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">
        Access Portal
      </h1>
      <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
        Sign in to manage your account
      </p>
    </div>

    <form className="space-y-6" onSubmit={handleSubmit}>
      {/* Email Input Field */}
      <div className="group">
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-gray-700 dark:text-gray-300 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors duration-200"
        >
          Email address
        </label>
        <div className="mt-2">
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="enter your email..."
            onChange={handleChange}
            // Cool input styling: No border by default, focus ring grows larger, background slightly darker
            className="appearance-none block w-full px-4 py-3 border border-transparent rounded-lg shadow-inner placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 sm:text-base transition duration-300 ease-in-out"
          />
        </div>
      </div>

      {/* Password Input Field */}
      <div className="group">
        <label
          htmlFor="password"
          className="block text-sm font-semibold text-gray-700 dark:text-gray-300 group-focus-within:text-indigo-600 dark:group-focus-within:text-indigo-400 transition-colors duration-200"
        >
          Password
        </label>
        <div className="mt-2">
          <input
            id="password"
            name="password"
            type="password"
            required
            placeholder="secure password"
            onChange={handleChange}
            // Same cool input styling
            className="appearance-none block w-full px-4 py-3 border border-transparent rounded-lg shadow-inner placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 focus:border-indigo-500 sm:text-base transition duration-300 ease-in-out"
          />
        </div>
      </div>

      {/* Forgot Password and Remember Me Checkbox */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center">
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            className="h-4 w-4 text-indigo-600 dark:text-indigo-500 bg-gray-200 dark:bg-gray-600 border-gray-300 rounded focus:ring-indigo-500/80"
          />
          <label
            htmlFor="remember-me"
            className="ml-2 block text-sm text-gray-700 dark:text-gray-300 select-none"
          >
            Keep me logged in
          </label>
        </div>

        <div className="text-sm">
          <a
            href="#"
            className="font-medium text-indigo-500 hover:text-indigo-400 dark:text-indigo-400 dark:hover:text-indigo-300 hover:underline transition-colors duration-200"
          >
            Reset password?
          </a>
        </div>
      </div>

      {/* Submit Button: Gradient color, subtle animation */}
      <div className='pt-2'>
        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-base font-semibold text-white  from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transform hover:-translate-y-0.5 transition duration-300 ease-in-out"
        >
          Sign In Securely
        </button>
      </div>
    </form>

    {/* Sign up link */}
    <div className="text-center text-sm text-gray-500 dark:text-gray-400 pt-2">
      New around here?{" "}
      <a
        href="#"
        className="font-bold text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300 hover:underline transition-colors duration-200"
      >
        Create Account Now
      </a>
    </div>
  </div>
</div>
  );
}
