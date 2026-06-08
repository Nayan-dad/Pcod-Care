// Login.jsx

import React, { useState } from "react";
import { User, ShieldCheck, Phone, Lock } from "lucide-react";

export default function Login() {
  const [role, setRole] = useState("user");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200 p-5">
      
      {/* Main Card */}
      <div className="w-full max-w-md bg-white/30 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-white/40">

        {/* Logo Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-700">
            PCOD Care 🌸
          </h1>
          <p className="text-gray-600 mt-2">
            Your Personalized Wellness Companion
          </p>
        </div>

        {/* Role Toggle */}
        <div className="flex bg-pink-100 rounded-2xl p-1 mb-6">
          <button
            onClick={() => setRole("user")}
            className={`w-1/2 py-2 rounded-2xl font-semibold transition-all duration-300 ${
              role === "user"
                ? "bg-purple-600 text-white shadow-lg"
                : "text-purple-700"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <User size={18} />
              User
            </div>
          </button>

          <button
            onClick={() => setRole("admin")}
            className={`w-1/2 py-2 rounded-2xl font-semibold transition-all duration-300 ${
              role === "admin"
                ? "bg-purple-600 text-white shadow-lg"
                : "text-purple-700"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck size={18} />
              Admin
            </div>
          </button>
        </div>

        {/* Login Form */}
        <form className="space-y-5">

          {/* Phone Number */}
          <div>
            <label className="text-sm text-gray-700 font-medium">
              Mobile Number
            </label>

            <div className="flex items-center mt-2 bg-white rounded-2xl px-4 py-3 shadow-md">
              <Phone className="text-purple-500" size={20} />
              <input
                type="text"
                placeholder="Enter Mobile Number"
                className="w-full ml-3 outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-sm text-gray-700 font-medium">
              Password
            </label>

            <div className="flex items-center mt-2 bg-white rounded-2xl px-4 py-3 shadow-md">
              <Lock className="text-purple-500" size={20} />
              <input
                type="password"
                placeholder="Enter Password"
                className="w-full ml-3 outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <a
              href="#"
              className="text-sm text-purple-600 hover:underline"
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-2xl font-semibold text-lg shadow-lg hover:scale-105 transition-all duration-300"
          >
            Login
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="h-[1px] bg-gray-300 w-full"></div>
            <p className="text-gray-500 text-sm">OR</p>
            <div className="h-[1px] bg-gray-300 w-full"></div>
          </div>

          {/* Google Login */}
          <button
            type="button"
            className="w-full bg-white py-3 rounded-2xl shadow-md font-medium hover:bg-gray-100 transition-all duration-300"
          >
            Continue with Google
          </button>

          {/* Create Account */}
          <p className="text-center text-gray-600 mt-5">
            New here?{" "}
            <a
              href="#"
              className="text-purple-700 font-semibold hover:underline"
            >
              Create Account
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}