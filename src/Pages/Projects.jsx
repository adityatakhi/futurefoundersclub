import React from "react";

export function Projects() {
  const projects = [
    "Future Founders Website",
    "Game Development Project",
    "Problem Solving Platform",
    "Portfolio Builder",
    "Startup Validation System",
    "Community Dashboard",
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white px-6 md:px-16 py-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">Projects</h1>
        <p className="text-gray-300 mb-10">
          Small projects today create big startups tomorrow.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#111827] border border-gray-700 rounded-3xl p-6"
            >
              <p className="text-green-400 mb-2">Project #{index + 1}</p>
              <h2 className="text-xl font-semibold">{project}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
