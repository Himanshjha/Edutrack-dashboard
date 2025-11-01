import React from "react";

const ConfirmationModal = ({ show, onConfirm, onCancel }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-80">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Confirm Submission
        </h3>
        <p className="text-gray-600 mb-4">
          Are you sure you’ve submitted your assignment?
        </p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-3 py-1 border rounded-lg text-gray-600"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-3 py-1 bg-blue-600 text-white rounded-lg"
          >
            Yes, Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
