import React from "react";

export function About() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white px-6 md:px-16 py-20">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">About Us</h1>
        <p className="text-gray-300 text-lg leading-relaxed mb-10">
          Future Founders Club is for serious people who want to build skills,
          projects, and startup-level execution with strong teamwork.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#111827] p-6 rounded-3xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-3">Mission</h2>
            <p className="text-gray-400">Connect builders and create opportunities.</p>
          </div>

          <div className="bg-[#111827] p-6 rounded-3xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-3">Vision</h2>
            <p className="text-gray-400">Projects → Proof → Growth → Startup</p>
          </div>

          <div className="bg-[#111827] p-6 rounded-3xl border border-gray-700">
            <h2 className="text-xl font-semibold mb-3">Culture</h2>
            <p className="text-gray-400">No ego. Only execution.</p>
          </div>
        </div>
      </div>
    </div>
  );
}