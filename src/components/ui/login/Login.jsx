import { useState } from "react";

const Login = () => {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8">


        <div className="flex justify-between border-b mb-6">
          <button
            onClick={() => setActiveTab("login")}
            className={`pb-3 font-semibold ${activeTab === "login"
                ? "text-orange-500 border-b-2 border-orange-500"
                : "text-gray-400"
              }`}
          >
            DISTRIBUTOR LOGIN
          </button>

          <button
            onClick={() => setActiveTab("partner")}
            className={`pb-3 font-semibold ${activeTab === "partner"
                ? "text-orange-500 border-b-2 border-orange-500"
                : "text-gray-400"
              }`}
          >
            PARTNER WITH US
          </button>
        </div>


        {activeTab === "login" && (
          <form className="space-y-5">
            <div>
              <label className="block mb-1 font-medium">
                Email address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div className="text-center pt-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-3 rounded-full transition">
                Login
              </button>
            </div>
          </form>
        )}


        {activeTab === "partner" && (
          <form className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name *"
                className="border rounded-lg px-3 py-2"
              />
              <input
                type="text"
                placeholder="Last Name *"
                className="border rounded-lg px-3 py-2"
              />
            </div>

            <input
              type="text"
              placeholder="Company Name *"
              className="w-full border rounded-lg px-3 py-2"
            />

            <textarea
              placeholder="Address *"
              className="w-full border rounded-lg px-3 py-2"
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="City *"
                className="border rounded-lg px-3 py-2"
              />
              <input
                type="text"
                placeholder="Pincode *"
                className="border rounded-lg px-3 py-2"
              />
            </div>

            <input
              type="text"
              placeholder="Country *"
              className="w-full border rounded-lg px-3 py-2"
            />

            <input
              type="email"
              placeholder="Email *"
              className="w-full border rounded-lg px-3 py-2"
            />

            <input
              type="text"
              placeholder="Phone Number *"
              className="w-full border rounded-lg px-3 py-2"
            />

            <div className="text-center pt-3">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-3 rounded-full transition">
                Submit
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};

export default Login;
