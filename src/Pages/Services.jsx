import React from "react";

export function Services() {
  const services = [
    "Web Development",
    "Game Development",
    "AI / ML Projects",
    "Problem Solving",
    "Startup Planning",
    "Marketing & Branding",
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white px-6 md:px-16 py-20">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">Services</h1>
        <p className="text-gray-300 mb-10">
          Skills and execution areas we focus on.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#111827] border border-gray-700 rounded-3xl p-6"
            >
              <h2 className="text-xl font-semibold">{service}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}