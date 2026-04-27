import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function LandingPage() {
  const stats = [
    "30+ Members",
    "10+ Builders",
    "Startup Vision",
    "Execution First",
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <section className="px-6 md:px-16 py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gray-300 font-semibold tracking-[0.2em] mb-4 uppercase">
              Future Founders Club
            </p>

            <h1 className="text-4xl md:text-7xl font-bold leading-tight mb-6">
              Learn. Build. Grow.
              <br />
              Create Something Real.
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-8">
              A serious builders network where developers, creators, and future founders
              work together on real projects instead of just talking.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://t.me/futurefoundersclub"
                target="_blank"
                rel="noreferrer"
                className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-2xl font-semibold transition"
              >
                Join Community
              </a>

              <Link
                to="/projects"
                className="border border-gray-600 hover:bg-white hover:text-black px-8 py-4 rounded-2xl font-semibold transition"
              >
                View Projects
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="rounded-[2rem] overflow-hidden border border-gray-800 shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
              alt="Team collaborating on a startup project"
              className="w-full h-full min-h-[360px] object-cover"
            />
          </motion.div>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-[#111827] border border-gray-700 rounded-3xl p-6 text-center"
            >
              <p className="text-green-400 text-sm uppercase tracking-[0.2em] mb-3">
                {stat}
              </p>
              <p className="text-gray-300 text-lg font-semibold">
                {stat.includes("+") ? stat : stat}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
