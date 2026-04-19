import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const SLIDES = [
  {
    src: "/img1.jpg",
    caption: "Welcome to CS Club",
    paragraph: "Empowering innovation and technology at Ibn Tofail University.",
  },
  {
    src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1920&q=80",
    caption: "Teamwork & Collaboration",
    paragraph: "We innovate together to shape the future of digital learning.",
  },
  {
    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80",
    caption: "Learning & Growth",
    paragraph: "Workshops, training, and projects that boost your skills.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-[90vh] pt-20 overflow-hidden">
      {SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.src}
            alt={slide.caption}
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-extrabold mb-4"
            >
              {slide.caption}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="max-w-2xl text-gray-200 text-lg"
            >
              {slide.paragraph}
            </motion.p>
          </div>
        </div>
      ))}

      <div className="absolute bottom-10 w-full flex justify-center gap-3">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === index
                ? "bg-indigo-500 scale-125"
                : "bg-gray-500 opacity-70 hover:opacity-100"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
