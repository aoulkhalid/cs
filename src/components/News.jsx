import React, { useState } from "react";
import { motion } from "framer-motion";
import NewsModal from "./NewsModal";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function News({ newsList }) {
  const [selectedNews, setSelectedNews] = useState(null);

  return (
    <motion.section
      id="news"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="max-w-6xl mx-auto px-6 py-16"
    >
      <h2 className="text-3xl font-bold text-white mb-4 text-center">News & Events</h2>
      <p className="text-gray-400 mb-10 text-center">
        Stay updated with the latest events, workshops, and achievements from CS Club
      </p>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsList.map((news, i) => (
          <motion.div
            key={news._id ?? i}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedNews(news)}
            className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden shadow-lg hover:shadow-indigo-500/20 transition cursor-pointer"
          >
            <img src={news.image} alt={news.title} className="w-full h-60 object-cover" />
            <div className="p-6">
              <p className="text-sm text-gray-400 mb-2">{news.date}</p>
              <h3 className="text-xl font-semibold text-white mb-3">{news.title}</h3>
              <p className="text-gray-300 text-sm">{news.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <NewsModal news={selectedNews} onClose={() => setSelectedNews(null)} />
    </motion.section>
  );
}
