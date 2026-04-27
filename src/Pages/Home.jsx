import React from "react";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export function Home() {
  const features = [
    "Strong Teamwork",
    "Real Projects",
    "Startup Mindset",
    "Professional Growth",
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white px-6 md:px-16 py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-green-400 font-semibold mb-3">Future Founders Club</p>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Learn. Build. Grow.
            <br />
            Create Something Real.
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            A serious builders community for web dev, game dev, AI, startups,
            and real execution.
          </p>

          <div className="flex gap-4 flex-wrap">
            <a
              href="https://t.me/futurefoundersclub"
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 px-8 py-3 rounded-2xl font-semibold"
            >
              Join Now
            </a>

            <Link
              to="/projects"
              className="border border-gray-500 px-8 py-3 rounded-2xl font-semibold"
            >
              View Projects
            </Link>
          </div>
        </motion.div>

        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
          alt="team"
          className="rounded-3xl border border-gray-700 shadow-xl"
        />
      </div>

      <div className="grid md:grid-cols-4 gap-6 mt-16 max-w-6xl mx-auto">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-[#111827] border border-gray-700 rounded-2xl p-6 text-center"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}