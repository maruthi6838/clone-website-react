import React from "react";

const Contact = () => {
  return (
    <div className="bg-teal-700 min-h-screen flex items-center justify-center px-4">
      <div className="max-w-5xl w-full text-center">

        {/* Heading */}
        <p className="text-white tracking-widest mb-3">CONTACT</p>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Get In Touch With Us
        </h1>

        <p className="text-white text-lg mb-10 max-w-2xl mx-auto">
          Have an enquiry or a product in mind or an idea to discuss
          and explore? Write to us.
        </p>

        {/* Form */}
        <form className="space-y-6">

          {/* Row 1 */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Full Name *"
              className="w-full p-4 bg-gray-200 rounded outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-4 bg-gray-200 rounded outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Row 2 */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="tel"
              placeholder="Phone *"
              className="w-full p-4 bg-gray-200 rounded outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="text"
              placeholder="Institution"
              className="w-full p-4 bg-gray-200 rounded outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Row 3 */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="State *"
              className="w-full p-4 bg-gray-200 rounded outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="text"
              placeholder="Country"
              className="w-full p-4 bg-gray-200 rounded outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Message */}
          <textarea
            rows="6"
            placeholder="Message"
            className="w-full p-4 bg-gray-200 rounded outline-none focus:ring-2 focus:ring-yellow-400"
          ></textarea>

          {/* Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-yellow-400 text-black font-semibold px-10 py-3 rounded-full hover:bg-yellow-500 transition duration-300"
            >
              Submit
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Contact;
