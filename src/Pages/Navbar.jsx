import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#0B0F19]/95 backdrop-blur-lg border-b border-gray-800 px-6 md:px-16 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Future Founders Club"
            className="w-11 h-11 rounded-xl object-cover"
          />
          <h1 className="text-xl md:text-2xl font-bold text-gray-100">
            Future Founders Club
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <a
          href="https://t.me/futurefoundersclub"
          target="_blank"
          rel="noreferrer"
          className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-xl font-semibold text-white transition"
        >
          Join Now
        </a>
      </div>
    </nav>
  );
}