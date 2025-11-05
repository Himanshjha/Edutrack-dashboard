import React, { useState } from "react";
import ConfirmationModal from "./ConfirmationModal";

export default function AssignmentList({ role, data, onAdd, onSubmit }) {
  const [showForm, setShowForm] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const [newAssignment, setNewAssignment] = useState({
    title: "",
    description: "",
    dueDate: "",
    link: "",
    submissionType: "Individual",
  });

  const handleChange = (e) => {
    setNewAssignment({ ...newAssignment, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newAssignment.title || !newAssignment.dueDate) {
      alert("Please fill in all required fields!");
      return;
    }
    onAdd(newAssignment);
    setNewAssignment({
      title: "",
      description: "",
      dueDate: "",
      link: "",
      submissionType: "Individual",
    });
    setShowForm(false);
  };

  const handleSubmitClick = (assignmentId) => {
    setSelectedAssignment(assignmentId);
    setShowModal(true);
  };

  const handleConfirmSubmit = () => {
    onSubmit(selectedAssignment);
    setShowModal(false);
    setSelectedAssignment(null);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        {role === "student" ? "My Assignments" : "Manage Assignments"}
      </h2>

      {/* Admin Add Form */}
      {role === "admin" && (
        <div className="mb-6">
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            {showForm ? "Cancel" : "+ Add Assignment"}
          </button>

          {showForm && (
            <form
              onSubmit={handleAdd}
              className="bg-white shadow-md rounded-lg p-4 mt-4 space-y-3"
            >
              <input
                type="text"
                name="title"
                placeholder="Title"
                value={newAssignment.title}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
                required
              />
              <textarea
                name="description"
                placeholder="Description"
                value={newAssignment.description}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              ></textarea>
              <input
                type="date"
                name="dueDate"
                value={newAssignment.dueDate}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
                required
              />
              <select
                name="submissionType"
                value={newAssignment.submissionType}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              >
                <option value="Individual">Individual</option>
                <option value="Group">Group</option>
              </select>
              <input
                type="text"
                name="link"
                placeholder="Drive Link"
                value={newAssignment.link}
                onChange={handleChange}
                className="w-full border rounded-md p-2"
              />
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
              >
                Add Assignment
              </button>
            </form>
          )}
        </div>
      )}

      {/* Assignments List */}
      <div className="space-y-4">
        {data.length === 0 ? (
          <p className="text-gray-500 italic">No assignments available yet.</p>
        ) : (
          data.map((assignment) => (
            <div
              key={assignment.id}
              className="bg-white shadow-md rounded-lg p-4 transition"
            >
              <div className="flex justify-between items-center flex-wrap gap-3">
                <div>
                  <h3 className="font-semibold text-lg">{assignment.title}</h3>
                  <p className="text-sm text-gray-600">{assignment.description}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Due: {assignment.dueDate || "Not specified"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Submission Type:{" "}
                    <strong>{assignment.submissionType}</strong>
                  </p>

                  {assignment.link ? (
                    <a
                      href={assignment.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-md hover:bg-blue-200 transition font-medium"
                    >
                      🔗 View Submission Link
                    </a>
                  ) : (
                    <p className="text-gray-400 italic mt-2">
                      No submission link provided
                    </p>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="text-right">
                  <div className="w-40 bg-gray-200 rounded-full h-2.5 mb-1">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full"
                      style={{ width: `${assignment.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-600">
                    {assignment.progress}% completed
                  </span>
                </div>
              </div>

              {/* Student actions */}
              {role === "student" && (
                <>
                  {assignment.progress < 100 ? (
                    <button
                      onClick={() => handleSubmitClick(assignment.id)}
                      className="mt-3 bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
                    >
                      Mark as Submitted
                    </button>
                  ) : (
                    <p className="mt-2 text-green-600 font-medium">
                      ✅ Submitted on {assignment.acknowledgedAt || "N/A"}
                    </p>
                  )}
                </>
              )}

              {/* If group submission required but student not in group */}
              {role === "student" &&
                assignment.submissionType === "Group" &&
                !assignment.groupAssigned && (
                  <p className="mt-2 text-yellow-600 text-sm">
                    ⚠️ You are not part of any group for this assignment.
                  </p>
                )}
            </div>
          ))
        )}
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        show={showModal}
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowModal(false)}
      />
    </div>
  );
}
