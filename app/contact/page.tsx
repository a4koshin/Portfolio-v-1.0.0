"use client";
import React, { useState, FormEvent } from "react";

const Contact = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");
  const phoneNumber = "+252618404215";

  const handleMessage = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validation logic remains the same...
    if (!name || !email || !message) {
      setError("Please fill in all fields.");
      return;
    }
    // ... rest of validation

    setError("");

    const url =
      `https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Email: ${encodeURIComponent(email)}%0A` +
      `Message: ${encodeURIComponent(message)}`;

    window.open(url, "_blank")?.focus();
  };

  return (
    <div className="mx-auto max-w-7xl px-4">
      {/* Header Section */}
      <div className="mt-6 mb-16 text-center">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">Get In Touch</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          I'm open to new projects and ideas. Reach out via WhatsApp or social
          media—let's create something amazing together!
        </p>
      </div>
      <form onSubmit={handleMessage} className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex flex-col flex-1">
            <label htmlFor="name" className="mb-1 font-medium text-gray-700">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Kooshin"
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setName(e.target.value)
              }
              className="px-4 py-2 outline-none border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 transition w-full"
              required
            />
          </div>
          <div className="flex flex-col flex-1">
            <label htmlFor="email" className="mb-1 font-medium text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="kooshin@gmail.com"
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value)
              }
              className="px-4 py-2 outline-none border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 transition w-full"
              required
            />
          </div>
        </div>

        <div className="flex flex-col">
          <label htmlFor="message" className="mb-1 font-medium text-gray-700">
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="Write your message..."
            value={message}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setMessage(e.target.value)
            }
            className="px-4 py-2 outline-none border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 transition w-full"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition w-full md:w-auto"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
