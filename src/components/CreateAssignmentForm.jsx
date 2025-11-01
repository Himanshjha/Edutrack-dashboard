import React, { useState } from "react";

const CreateAssignmentForm = ({ addAssignment }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [driveLink, setDriveLink] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !dueDate || !driveLink) return;
    addAssignment({ title, description, dueDate, driveLink });
    setTitle("");
    setDescription("");
    setDueDate("");
    setDriveLink("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow-md mb-6"
    >
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        Create Assignment
      </h3>
      <div className="grid gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="border p-2 rounded-lg"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="border p-2 rounded-lg"
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="border p-2 rounded-lg"
        />
        <input
          value={driveLink}
          onChange={(e) => setDriveLink(e.target.value)}
          placeholder="Google Drive Link"
          className="border p-2 rounded-lg"
        />
      </div>
      <button
        type="submit"
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Add Assignment
      </button>
    </form>
  );
};

export default CreateAssignmentForm;
