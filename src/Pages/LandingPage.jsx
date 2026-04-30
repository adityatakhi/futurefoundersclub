import { Link } from "react-router-dom";
import landing from "../assets/landing.png";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative text-white flex flex-col justify-between"
      style={{ backgroundImage: `url(${landing})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* HERO */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 flex flex-1 items-center justify-center text-center px-6"
      >
        <div className="max-w-3xl">
          <p className="text-sm tracking-widest text-gray-400 mb-4 uppercase">
            Future Founders Club
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Learn. Build. Grow.
            <br />
            <span className="text-green-400">
              Create Something Real.
            </span>
          </h1>

          <p className="text-gray-400 mb-8">
            Builders community where developers and creators collaborate on real projects.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="https://t.me/futurefoundersclub"
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl font-medium transition"
            >
              Join Community
            </a>

            <Link
              to="/projects"
              className="border border-gray-500 px-6 py-3 rounded-xl hover:bg-white hover:text-black transition"
            >
              View Projects
            </Link>
          </div>
        </div>
      </motion.div>

      {/* SIMPLE BOTTOM TEXT */}
      <div className="relative z-10 text-center pb-8 px-6">
        <p className="text-gray-400 text-sm md:text-base tracking-wide">
          30+ Members • 10+ Builders • Startup Vision • Execution First
        </p>
      </div>
    </div>
  );
}