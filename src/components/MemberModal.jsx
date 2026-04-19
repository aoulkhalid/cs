import React from "react";
import { FaTimes } from "react-icons/fa";

export default function MemberModal({ member, onClose }) {
  if (!member) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 rounded-xl p-8 max-w-md w-full relative shadow-lg border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors duration-200"
        >
          <FaTimes size={22} />
        </button>

        <div className="text-center">
          <img
            src={member.image}
            alt={member.name}
            className="w-28 h-28 mx-auto rounded-full mb-4 border-2 border-indigo-500 object-cover"
          />
          <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
          <p className="text-indigo-400 font-medium mb-3">{member.role}</p>

          <div className="text-gray-300 text-sm space-y-2">
            {member.email && (
              <p>
                <strong>Email:</strong> {member.email}
              </p>
            )}
            {member.phone && (
              <p>
                <strong>Phone:</strong> {member.phone}
              </p>
            )}
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-indigo-400 hover:underline"
              >
                View LinkedIn Profile
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
