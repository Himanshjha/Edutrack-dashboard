import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { assignmentsData } from "../data/assignmentsData";
import AssignmentList from "../components/AssignmentList";

export default function AssignmentsPage() {
  const { courseId } = useParams();
  const role = localStorage.getItem("userRole");
  const [data, setData] = useState(assignmentsData[courseId] || []);

  const handleAdd = (newAssignment) => {
    setData([...data, { id: Date.now(), ...newAssignment, progress: 0 }]);
  };

  const handleSubmit = (id) => {
    setData(
      data.map((a) =>
        a.id === id ? { ...a, progress: 100, acknowledgedAt: new Date().toLocaleString() } : a
      )
    );
  };

  return (
    <div className="p-6">
      <AssignmentList role={role} data={data} onAdd={handleAdd} onSubmit={handleSubmit} />
    </div>
  );
}
