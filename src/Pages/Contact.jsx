import { useState } from "react";

export function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form); // abhi ke liye
    alert("Message sent (console check karo)");
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white px-6 md:px-16 py-20 flex items-center">
      <div className="max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-12">

        {/* LEFT SIDE */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Let’s Connect
          </h1>

          <p className="text-gray-400 mb-8">
            Have an idea, want to collaborate, or join the club? Drop a message.
          </p>

          <div className="bg-[#111827] border border-gray-700 rounded-2xl p-6">
            <p className="text-gray-400 text-sm mb-2">Email</p>
            <p className="text-green-400 font-semibold">
              kuamraditya01@gmail.com
            </p>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#111827] border border-gray-700 rounded-2xl p-8 space-y-5"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 rounded-xl bg-[#0B0F19] border border-gray-700 focus:outline-none focus:border-green-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 rounded-xl bg-[#0B0F19] border border-gray-700 focus:outline-none focus:border-green-400"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            className="w-full p-3 rounded-xl bg-[#0B0F19] border border-gray-700 focus:outline-none focus:border-green-400"
          />

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 py-3 rounded-xl font-semibold transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}