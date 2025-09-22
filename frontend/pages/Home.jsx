import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center space-y-6 p-6">
      <h1 className="text-3xl font-bold text-blue-800">Admin Dashboard</h1>

      <button
        onClick={() => navigate("/add-subject")}
        className="w-64 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        Add Subject
      </button>

      <button
        onClick={() => navigate("/feedback")}
        className="w-64 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition"
      >
        Feedback Page
      </button>

      <button
        onClick={() => navigate("/students")}
        className="w-64 bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition"
      >
        Manage Students
      </button>
    </div>
  );
};

export default Home;
