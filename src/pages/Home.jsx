import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Team from "../components/Team";
import Formations from "../components/Formations";
import News from "../components/News";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { useClubData } from "../hooks/useClubData";

export default function Home() {
  const { members, formations, newsList, loading, error } = useClubData();

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navbar />
      <Hero />
      <About />

      {error && (
        <div className="text-center py-10 text-red-400">
          <p>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded text-sm text-white transition"
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center py-24">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <Team members={members} />
          <Formations formations={formations} />
          <News newsList={newsList} />
        </>
      )}

      <Contact />
      <Footer />
    </div>
  );
}
