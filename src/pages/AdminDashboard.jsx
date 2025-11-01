import React from "react";
import CreateAssignmentForm from "../components/CreateAssignmentForm";
import ProgressBar from "../components/ProgressBar";

const AdminDashboard = ({ assignments, updateAssignments, students }) => {
  const addAssignment = (data) => {
    const newAssignment = {
      id: assignments.length + 1,
      ...data,
      submissions: Object.fromEntries(students.map((s) => [s.id, false])),
    };
    const updated = [...assignments, newAssignment];
    updateAssignments(updated);
  };

  return (
    <div>
      <CreateAssignmentForm addAssignment={addAssignment} />
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Assignment Overview
      </h2>
      <div className="space-y-4">
        {assignments.map((a) => {
          const total = students.length;
          const completed = Object.values(a.submissions).filter(Boolean).length;
          return (
            <div
              key={a.id}
              className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <h3 className="font-semibold text-gray-800">{a.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{a.description}</p>
              <ProgressBar completed={completed} total={total} />
              <p className="text-xs text-gray-500 mt-1">
                {completed}/{total} students submitted
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminDashboard;
