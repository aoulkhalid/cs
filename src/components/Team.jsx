import React, { useState } from "react";
import { motion } from "framer-motion";
import MemberModal from "./MemberModal";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Team({ members }) {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <motion.section
      id="team"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-6xl mx-auto px-6 py-20"
    >
      <h2 className="text-3xl font-bold text-white mb-8 text-center">Our Team</h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
        {members.map((member, i) => (
          <motion.div
            key={member._id ?? i}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedMember(member)}
            className="bg-gray-800 border border-gray-700 rounded-xl p-6 text-center cursor-pointer hover:scale-105 transition-transform duration-300 hover:border-indigo-500"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-28 h-28 mx-auto rounded-full mb-4 object-cover border-2 border-indigo-500 hover:brightness-110 transition"
            />
            <h3 className="text-lg font-semibold text-white">{member.name}</h3>
            <p className="text-gray-400 text-sm">{member.role}</p>
          </motion.div>
        ))}
      </div>

      <MemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
    </motion.section>
  );
}
