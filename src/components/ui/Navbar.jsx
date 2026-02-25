import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";

const Navbar = () => {
  const location = useLocation();

  const menu = [
    { name: "HOME", path: "/" },
    { name: "ABOUT US", path: "/about" },
    { name: "PRODUCTS", path: "/products" },
    { name: "CAREERS", path: "/careers" },
    { name: "SUPPORT", path: "/support" },
    { name: "CONTACT US", path: "/contact" },
  ];

  return (
    <div className="w-full bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <img src="/navbar/logo.png" alt="logo" className="w-36" />

        {/* Right Section */}
        <div className="flex flex-col gap-4">

          {/* Top Buttons */}
          <div className="flex justify-end gap-3 text-sm">
            {["Blogs", "Downloads", "News & Events", "Login"].map((item) =>
              item === "Login" ? (
                <Link
                  key={item}
                  to="/login"
                  className="px-3 py-1 bg-gray-100 rounded shadow-sm hover:bg-gray-200"
                >
                  {item}
                </Link>
              ) : (
                <button
                  key={item}
                  className="px-3 py-1 bg-gray-100 rounded shadow-sm hover:bg-gray-200"
                >
                  {item}
                </button>
              )
            )}

          </div>

          {/* Main Menu */}
          <div className="flex items-center gap-10">

            <div className="flex gap-8 font-medium text-sm tracking-wide">
              {menu.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`hover:text-orange-500 transition ${location.pathname == item.path
                      ? "text-orange-500 font-semibold"
                      : ""
                    }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex gap-3">
              <div className="w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-full cursor-pointer">
                <FaFacebookF size={14} />
              </div>
              <div className="w-8 h-8 flex items-center justify-center bg-blue-700 text-white rounded-full cursor-pointer">
                <FaLinkedinIn size={14} />
              </div>
            </div>

            {/* Search Box */}
            <div className="w-12 h-12 bg-indigo-900 flex items-center justify-center rounded-md cursor-pointer">
              <FiSearch className="text-white text-lg" />
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;
