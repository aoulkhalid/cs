import React, { useState } from "react";
import { motion } from "framer-motion";
import FormationModal from "./FormationModal";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Formations({ formations }) {
  const [selectedFormation, setSelectedFormation] = useState(null);

  return (
    <motion.section
      id="formations"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-6xl mx-auto px-6 py-16"
    >
      <h2 className="text-3xl font-bold text-white mb-4 text-center">Formations</h2>
      <p className="text-gray-400 mb-10 text-center">
        Explore our training programs designed to enhance your skills in various tech domains
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center place-items-center">
        {formations.map((formation, i) => (
          <motion.div
            key={formation._id ?? i}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedFormation(formation)}
            className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden shadow-lg hover:shadow-indigo-500/20 transition transform hover:scale-105 cursor-pointer w-80"
          >
            <img
              src={formation.image}
              alt={formation.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-5 text-center">
              <h3 className="text-lg font-semibold text-white mb-1">{formation.title}</h3>
              <p className="text-sm text-gray-400 mb-2">{formation.duration}</p>
              <p className="text-gray-400 text-sm line-clamp-2">{formation.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <FormationModal
        formation={selectedFormation}
        onClose={() => setSelectedFormation(null)}
      />
    </motion.section>
  );
}
