import React from "react";

const AssignmentCard = ({ assignment, onSubmitClick, submitted }) => (
  <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all">
    <h2 className="text-lg font-semibold text-gray-800">{assignment.title}</h2>
    <p className="text-gray-600 text-sm mt-1">{assignment.description}</p>
    <p className="text-gray-500 text-xs mt-2">
      Due: {assignment.dueDate}
    </p>
    <div className="mt-3 flex justify-between items-center">
      <a
        href={assignment.driveLink}
        target="_blank"
        rel="noreferrer"
        className="text-blue-600 text-sm underline"
      >
        View Drive Link
      </a>
      <button
        onClick={onSubmitClick}
        disabled={submitted}
        className={`px-3 py-1 text-sm rounded-lg ${
          submitted
            ? "bg-green-500 text-white cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-600 text-white"
        }`}
      >
        {submitted ? "Submitted" : "Submit"}
      </button>
    </div>
  </div>
);

export default AssignmentCard;
