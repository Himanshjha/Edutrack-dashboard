import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AssignmentList from "./components/AssignmentList";
import assignmentsData, { students } from "./data/mockData";

export default function App() {
  const [role, setRole] = useState("student");
  // For demo: simulate currently logged-in student id
  const [currentStudentId] = useState(1); // change to 2 etc. for testing other students

  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem("assignments");
    if (saved) return JSON.parse(saved);
    // compute progress for initial data
    return assignmentsData.map(a => {
      const total = Object.keys(a.submissions).length;
      const completed = Object.values(a.submissions).filter(Boolean).length;
      return { ...a, progress: Math.round((completed / total) * 100) };
    });
  });

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  // Add new assignment (admin) — initialize submissions for all students
  const addAssignment = (newAssignment) => {
    const id = Date.now();
    const submissions = Object.fromEntries(students.map(s => [s.id, false]));
    const newEntry = { id, progress: 0, submissions, ...newAssignment };
    setAssignments(prev => [...prev, newEntry]);
  };

  // Per-student double confirmation and mark that student's submission
  const markAsSubmitted = (assignmentId) => {
    const ok1 = window.confirm("Are you sure you have submitted this assignment?");
    if (!ok1) return;
    const ok2 = window.confirm("Final confirmation — mark submission?");
    if (!ok2) return;

    setAssignments(prev =>
      prev.map(a => {
        if (a.id !== assignmentId) return a;
        const subs = { ...a.submissions, [currentStudentId]: true };
        const total = Object.keys(subs).length;
        const completed = Object.values(subs).filter(Boolean).length;
        return { ...a, submissions: subs, progress: Math.round((completed / total) * 100) };
      })
    );
    alert("✅ Submission recorded for your account");
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <Navbar role={role} setRole={setRole} />
      <main className="max-w-5xl mx-auto p-6">
        <AssignmentList
          role={role}
          data={assignments}
          onAdd={addAssignment}
          onSubmit={markAsSubmitted}
          students={students}
          currentStudentId={currentStudentId}
        />
      </main>
    </div>
  );
}
