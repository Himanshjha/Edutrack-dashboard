import React, { useState } from "react";
import AssignmentCard from "../components/AssignmentCard";
import ConfirmationModal from "../components/ConfirmationModal";

const StudentDashboard = ({ assignments, updateAssignments, studentId }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const handleSubmitClick = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const handleConfirm = () => {
    const updated = assignments.map((a) =>
      a.id === selectedId
        ? { ...a, submissions: { ...a.submissions, [studentId]: true } }
        : a
    );
    updateAssignments(updated);
    setShowModal(false);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Your Assignments
      </h2>
      <div className="grid md:grid-cols-2 gap-4">
        {assignments.map((a) => (
          <AssignmentCard
            key={a.id}
            assignment={a}
            onSubmitClick={() => handleSubmitClick(a.id)}
            submitted={a.submissions[studentId]}
          />
        ))}
      </div>
      <ConfirmationModal
        show={showModal}
        onConfirm={handleConfirm}
        onCancel={() => setShowModal(false)}
      />
    </div>
  );
};

export default StudentDashboard;
