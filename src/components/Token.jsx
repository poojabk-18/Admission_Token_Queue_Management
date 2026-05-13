import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Token() {
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    setShowSuccess(true); // show popup
  };

  const handleClose = () => {
    setShowSuccess(false);
    navigate("/status"); // redirect to Status page
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6 py-12">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Admission Token Form
        </h1>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Student Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Student Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter student name"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Branch */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Branch <span className="text-red-500">*</span>
            </label>
            <select
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Branch</option>
              <option>CSE</option>
              <option>EEE</option>
              <option>ECE</option>
              <option>CIVIL</option>
              <option>MECH</option>
              <option>AIML</option>
              <option>CSDS</option>
              <option>CSBS</option>
              <option>VSD</option>
            </select>
          </div>

          {/* Payment Type */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Payment Type <span className="text-red-500">*</span>
            </label>
            <select
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Payment Type</option>
              <option>Loan</option>
              <option>Self</option>
              <option>Both</option>
            </select>
          </div>

          {/* Batch */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Batch <span className="text-red-500">*</span>
            </label>
            <select
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Batch</option>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Evening</option>
            </select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-96 p-6 relative text-center">
            {/* Exit Button */}
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold text-green-600 mb-4">
              Token Booked Successfully
            </h2>
            <p className="text-gray-800 mb-6">
              Token Number: <span className="font-bold">111</span>
            </p>

            <button
              onClick={handleClose}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Token;
