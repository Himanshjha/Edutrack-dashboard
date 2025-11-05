import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AssignmentsPage from "./pages/AssignmentsPage";

export default function App() {
  const [role, setRole] = useState(localStorage.getItem("userRole") || null);

  useEffect(() => {
    if (role) localStorage.setItem("userRole", role);
  }, [role]);

  return (
    <Router>
      {role && <Navbar role={role} setRole={setRole} />}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={role ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/assignments/:courseId"
          element={role ? <AssignmentsPage /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}
