import React, { useState } from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire up actual email/form submission
    console.log("Form submitted:", form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <motion.section
      id="contact"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-4xl mx-auto px-6 py-20 text-center"
    >
      <h2 className="text-3xl font-bold text-white mb-6">Contact</h2>
      <p className="text-gray-400 mb-8">Une question ou une idée ? Envoyez-nous un message !</p>

      {submitted ? (
        <p className="text-indigo-400 font-medium">
          ✅ Message sent! We'll get back to you soon.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Votre nom"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Votre email"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="4"
            placeholder="Votre message"
            required
            className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded text-sm text-white transition"
          >
            Envoyer
          </button>
        </form>
      )}
    </motion.section>
  );
}
