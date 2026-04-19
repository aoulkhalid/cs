import React from "react";
import { FaTimes } from "react-icons/fa";

export default function NewsModal({ news, onClose }) {
  if (!news) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 rounded-xl p-8 max-w-lg w-full relative shadow-lg border border-gray-700"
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
            src={news.image}
            alt={news.title}
            className="w-32 h-32 mx-auto rounded-full mb-4 border-2 border-indigo-500 object-cover"
          />
          <h3 className="text-2xl font-bold text-white mb-2">{news.title}</h3>
          <p className="text-indigo-400 font-medium mb-3">{news.date}</p>
          <p className="text-gray-300 text-sm mb-4">{news.description}</p>

          {news.details && (
            <div className="text-gray-300 text-sm mb-4 space-y-1">
              {news.details.location && (
                <p>
                  <strong>Location:</strong> {news.details.location}
                </p>
              )}
              {news.details.duration && (
                <p>
                  <strong>Duration:</strong> {news.details.duration}
                </p>
              )}
              {news.details.instructor && (
                <p>
                  <strong>Instructor:</strong> {news.details.instructor}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
