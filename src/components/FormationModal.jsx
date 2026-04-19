import React from "react";
import { motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

export default function FormationModal({ formation, onClose }) {
  if (!formation) return null;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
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

        <img
          src={formation.image}
          alt={formation.title}
          className="w-full h-48 object-cover rounded-lg mb-5 border border-indigo-500"
        />
        <h3 className="text-2xl font-bold text-white mb-2">{formation.title}</h3>
        <p className="text-indigo-400 font-medium mb-3">{formation.duration}</p>
        <p className="text-gray-300 text-sm mb-4">{formation.description}</p>

        {formation.details && (
          <div className="text-gray-400 text-sm space-y-2">
            {formation.details.instructor && (
              <p>
                <strong>Instructor:</strong> {formation.details.instructor}
              </p>
            )}
            {formation.details.date && (
              <p>
                <strong>Next Session:</strong> {formation.details.date}
              </p>
            )}
            {formation.details.location && (
              <p>
                <strong>Location:</strong> {formation.details.location}
              </p>
            )}
          </div>
        )}

        <div className="text-center mt-4">
          <a
            href="https://forms.gle/TON-LIEN-GOOGLE-FORMS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full transition"
          >
            S'inscrire
          </a>
        </div>
      </motion.div>
    </div>
  );
}
