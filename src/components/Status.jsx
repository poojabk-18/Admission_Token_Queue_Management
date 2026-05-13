import React from "react";
import { Link } from "react-router-dom"; // assuming you're using react-router

function Status() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Admission Card */}
        <div className="bg-white shadow-lg rounded-lg p-8 flex flex-col items-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-blue-600 mb-4">
            Admission
          </h1>
          <p className="text-5xl font-bold text-gray-800">111</p>
        </div>

        {/* Document Submission Card */}
        <div className="bg-white shadow-lg rounded-lg p-8 flex flex-col items-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-green-600 mb-4 whitespace-nowrap">
            Document Submission
          </h1>
          <p className="text-5xl font-bold text-gray-800">222</p>
        </div>
      </div>

      {/* Back to Home Link */}
      <div className="mt-8">
        <Link
          to="/"
          className="text-blue-600 font-semibold hover:underline text-lg"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Status;
