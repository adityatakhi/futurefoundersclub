import React from "react";
import { FaInstagram, FaLinkedin, FaGithub, FaTelegram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0B0F19] border-t border-gray-800 px-6 md:px-16 py-14">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-100 mb-2">
            Future Founders Club
          </h2>
          <p className="text-gray-400">
            No ego. No excuses. Only growth and execution.
          </p>
        </div>

        <div className="flex items-center gap-6 text-3xl text-gray-200">
          <a href="https://www.instagram.com/aditya_takhi?igsh=MXBhbXpvYm9vYmZvdQ==" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://www.linkedin.com/in/aditya-kumar-7a6764378?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://github.com/kuamraditya01-ship-it" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://t.me/futurefoundersclub" target="_blank" rel="noreferrer">
            <FaTelegram />
          </a>
        </div>
      </div>
    </footer>
  );
}