import React from "react";
import { FaInstagram, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

const SOCIAL_LINKS = [
  {
    href: "https://www.instagram.com/cs_club.fsk/",
    icon: <FaInstagram />,
    label: "Instagram",
    hoverClass: "hover:text-indigo-400",
  },
  {
    href: "mailto:csclub@ibntofail.edu.ma",
    icon: <FaEnvelope />,
    label: "Email",
    hoverClass: "hover:text-indigo-400",
  },
  {
    href: "https://www.linkedin.com/company/csclub-ibntofail",
    icon: <FaLinkedin />,
    label: "LinkedIn",
    hoverClass: "hover:text-indigo-400",
  },
  {
    href: "https://chat.whatsapp.com/ISBa8MtFc5Z5Gvs8YrL1Z6",
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    hoverClass: "hover:text-green-400",
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 border-t border-gray-800 text-center py-6">
      <div className="flex justify-center gap-6 text-xl">
        {SOCIAL_LINKS.map(({ href, icon, label, hoverClass }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
            className={`transition ${hoverClass}`}
          >
            {icon}
          </a>
        ))}
      </div>
      <p className="mt-4 text-sm">
        © {new Date().getFullYear()} CS Club - Ibn Tofail University. All rights reserved.
      </p>
    </footer>
  );
}
