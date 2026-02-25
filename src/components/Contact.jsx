import React from 'react'
import InnerBanner from './ui/InnerBanner'
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";

function Contact() {
  return (
    <div>
      <InnerBanner title="CONTACT" />


      <div className="max-w-6xl mx-auto py-16 px-6">

        <div className="grid md:grid-cols-2 gap-10">

          {/* USA */}
          <div className="border-t-2 border-b-2 border-black py-6">
            <h3 className="text-teal-700 font-semibold text-xl mb-4 flex items-center gap-2">
              USA
            </h3>

            <p className="mb-3">
              7026 Koll Center Parkway, STE#211<br />
              Pleasanton, CA 94566, USA
            </p>

            <p className="mt-4">📞 +1 925-218-6939</p>
            <p>📠 040-2701-5544</p>
          </div>

          {/* INDIA */}
          <div className="border-t-2 border-b-2 border-black py-6">
            <h3 className="text-teal-700 font-semibold text-xl mb-4 flex items-center gap-2">
              🇮🇳 INDIA
            </h3>

            <p className="mb-3">
              PS Heights, Plot# A-28/1/11B/B,<br />
              Road#15 Nacharam IDA,<br />
              Hyderabad - 500 076, Telangana
            </p>

            <p className="mt-4">📞 040-2701-5533/5544</p>
            <p>📠 040-2701-5544</p>
          </div>

          {/* CANADA */}
          <div className="border-t-2 border-b-2 border-black py-6 md:col-span-1">
            <h3 className="text-teal-700 font-semibold text-xl mb-4 flex items-center gap-2">
              🇨🇦 CANADA
            </h3>

            <p className="mb-3">
              30 Bertrand Ave, Unit B209,<br />
              Scarborough, Ontario - M1L 2P5
            </p>

            <p className="mt-4">📞 +1 437-269-3912</p>
          </div>

        </div>

        {/* Email + Social */}
        <div className="mt-12 space-y-6">

          <div>
            <span className="font-semibold">Email Us:</span>{" "}
            <a
              href="mailto:info@pathnsitu.com"
              className="text-orange-600 underline hover:text-orange-800"
            >
              info@pathnsitu.com
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-semibold">Follow Us:</span>
            <div className="flex gap-4 text-xl">
              <FaFacebook className="cursor-pointer hover:text-blue-600" />
              <FaLinkedin className="cursor-pointer hover:text-blue-700" />
            </div>
          </div>

        </div>

      </div>


      <div className="bg-gray-100 py-16 px-6 md:px-20">
        <div className="text-center mb-12">
          <h2 className="inline-block bg-teal-700 text-white px-10 py-3 text-2xl font-semibold">
            Contact Us
          </h2>
        </div>


        <form className="max-w-6xl mx-auto space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block mb-2 font-medium">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full p-4 bg-gray-200 rounded shadow-sm outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                className="w-full p-4 bg-gray-200 rounded shadow-sm outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>


          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block mb-2 font-medium">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                className="w-full p-4 bg-gray-200 rounded shadow-sm outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Institution <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="w-full p-4 bg-gray-200 rounded shadow-sm outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>


          <div>
            <label className="block mb-2 font-medium">
              State <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full p-4 bg-gray-200 rounded shadow-sm outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Country <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full p-4 bg-gray-200 rounded shadow-sm outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              rows="6"
              className="w-full p-4 bg-gray-200 rounded shadow-sm outline-none focus:ring-2 focus:ring-teal-500"
            ></textarea>
          </div>

          <div className="text-center pt-6">
            <button
              type="submit"
              className="bg-red-700 text-white px-12 py-3 rounded-full font-semibold hover:bg-orange-400 transition"
            >
              Submit
            </button>
          </div>

        </form>


        <div className="w-full mt-16">
          <iframe
            src="https://www.google.com/maps/embed?"
            width="100%"
            height="600"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Company Location"
          ></iframe>
        </div>


      </div>
    </div>
  )
}

export default Contact
