import React from "react";

export function Contact() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white px-6 md:px-16 py-20">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-6">Contact</h1>
        <p className="text-gray-300 mb-8">
          For collaboration, startup discussion, or joining the club.
        </p>

        <div className="bg-[#111827] border border-gray-700 rounded-3xl p-8">
          <p className="text-gray-400 mb-3">Email</p>
          <a
            href="mailto:kuamraditya01@gmail.com"
            className="text-green-400 text-xl font-semibold"
          >
            kuamraditya01@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}