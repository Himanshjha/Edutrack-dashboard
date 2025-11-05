import React from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ role, setRole }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1
        className="text-xl font-semibold cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        EduTrack Dashboard
      </h1>

      <div className="flex items-center space-x-3">
        <span className="text-sm font-medium">
          Role: <strong>{role}</strong>
        </span>

        <button
          onClick={() => setRole(role === "student" ? "admin" : "student")}
          className="bg-white text-blue-600 px-3 py-1 rounded-md font-semibold hover:bg-blue-100 transition"
        >
          Switch to {role === "student" ? "Admin" : "Student"}
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded-md font-semibold hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
