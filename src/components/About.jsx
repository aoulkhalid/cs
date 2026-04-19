import React from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const MISSION_POINTS = [
  "Foster innovation and creativity through hands-on coding projects and workshops.",
  "Encourage teamwork, collaboration, and mentorship within our community.",
  "Provide learning opportunities in AI, Web Development, and Data Science.",
  "Connect students with industry professionals and real-world tech experiences.",
];

export default function About() {
  return (
    <motion.section
      id="about"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center">
        About CS Club
      </h2>
      <p className="text-gray-400 text-center mb-8 max-w-3xl mx-auto">
        The Computer Science Club at Ibn Tofail University is a vibrant community of passionate
        students who collaborate, innovate, and share knowledge. We empower members to enhance
        both technical and soft skills through engaging activities, workshops, and real-world
        projects.
      </p>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        <motion.img
          src="/ttt1.png"
          alt="CS Team Collaboration"
          className="w-full rounded-lg shadow-lg border-2 border-indigo-500"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        />

        <motion.ul
          className="space-y-4"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          {MISSION_POINTS.map((point, i) => (
            <li key={i} className="flex items-start gap-3 text-gray-300">
              <span className="text-indigo-500 text-xl mt-1">✦</span>
              <span>{point}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </motion.section>
  );
}
