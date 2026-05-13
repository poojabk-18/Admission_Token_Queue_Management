import React, { useState } from "react";
import { Link } from "react-router-dom";
import queueImage from "../assets/editedqueue.png";
import logoImage from "../assets/activist.png"; // <-- add your logo file here

export default function HeroSection() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
        {/* Logo + Title */}
        <div className="flex items-center space-x-3">
          <img
            src={logoImage}
            alt="Logo"
            className="w-10 h-10 object-contain"
          />
          <h1 className="text-2xl font-bold text-blue-600">Admission Queue</h1>
        </div>

        {/* Right Links */}
        <div className="space-x-6">
          <Link
            to="/status"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Token Status
          </Link>
          <button
            onClick={() => setShowLogin(true)}
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Admin Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-10 justify-between px-8 md:px-16 py-16">
        {/* Left Content */}
        <div className="md:w-1/2 flex flex-col gap-10">
          <h2 className="text-4xl font-extrabold text-gray-800 leading-snug">
            Admission Token Queue Management
          </h2>
          <p className="text-lg text-gray-600">
            Transform the admission experience with a smart, web‑based queue
            management system designed specifically for colleges. Students can
            conveniently book tokens online, track their position in real time,
            and submit documents without the stress of waiting in crowded lines.
          </p>
          <div className="flex space-x-4">
            <Link
              to="/token"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              Admission Token
            </Link>
            <Link
              to="/documents"
              className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
            >
              Document Submission
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="md:w-[31rem] mt-10 md:mt-0 flex justify-center">
          <img
            src={queueImage}
            alt="Queue Management"
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Admin Login Popup */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6 relative">
            {/* Exit Button */}
            <button
              onClick={() => setShowLogin(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
              Admin Login
            </h2>

            {/* Username */}
            <input
              type="text"
              placeholder="Username"
              className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Login Button */}
            <div className="flex justify-center">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
                LOGIN
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
