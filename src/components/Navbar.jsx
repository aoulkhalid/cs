import React, { useState, useEffect } from "react";
import { FaTimes, FaBars } from "react-icons/fa";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Team", href: "#team" },
  { name: "Formations", href: "#formations" },
  { name: "News", href: "#news" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      sections.forEach((section) => {
        const top = section.offsetTop - 120;
        const height = section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
          setActive(`#${section.id}`);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full bg-gray-950/80 backdrop-blur-sm border-b border-gray-800 z-[9999]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold text-white">
          <span className="text-indigo-500">CS Club</span>
          <span className="hidden sm:inline text-gray-400 text-sm">Ibn Tofail University</span>
        </a>

        <ul className="hidden sm:flex gap-6 text-sm font-medium">
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setActive(link.href)}
                className={`transition ${
                  active === link.href
                    ? "text-indigo-400 font-semibold"
                    : "text-gray-300 hover:text-indigo-400"
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="sm:hidden text-gray-300"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {menuOpen && (
        <ul className="sm:hidden bg-gray-950/90 flex flex-col gap-4 p-6 border-t border-gray-800">
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block text-gray-300 hover:text-indigo-400 ${
                  active === link.href ? "text-indigo-400 font-semibold" : ""
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
