import React from "react";
import { useNavigate } from "react-router-dom";
import { coursesData } from "../data/coursesData";

export default function Dashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("userRole");

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        {role === "admin" ? "Professor Courses" : "My Courses"}
      </h2>
      <div className="grid md:grid-cols-3 gap-4">
        {coursesData.map((c) => (
          <div
            key={c.id}
            onClick={() => navigate(`/assignments/${c.id}`)}
            className="cursor-pointer bg-white shadow-md p-4 rounded-lg hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-lg">{c.name}</h3>
            <p className="text-gray-500">{c.code}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
