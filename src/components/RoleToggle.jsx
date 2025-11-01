import React from "react";

const RoleToggle = ({ role, setRole }) => (
  <div className="flex justify-center my-6">
    <button
      onClick={() => setRole("student")}
      className={`px-4 py-2 rounded-l-lg ${
        role === "student"
          ? "bg-blue-600 text-white"
          : "bg-white border border-gray-300"
      }`}
    >
      Student
    </button>
    <button
      onClick={() => setRole("admin")}
      className={`px-4 py-2 rounded-r-lg ${
        role === "admin"
          ? "bg-blue-600 text-white"
          : "bg-white border border-gray-300"
      }`}
    >
      Admin
    </button>
  </div>
);

export default RoleToggle;
