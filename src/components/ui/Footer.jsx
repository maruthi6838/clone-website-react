// import React from 'react'
// import { Link } from "react-router-dom"

// const Footer = () => {
//   return (
//     <footer className="bg-slate-900 text-gray-300">

//       <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">

//         {/* Quick Links */}
//         <div>
//           {/* <h2 className="text-yellow-400 font-semibold text-lg mb-4">
//             Quick Links
//           </h2> */}
//           <ul className="space-y-2">
//             <li><Link to="/about" className="hover:text-white">About Us</Link></li>
//             <li><Link to="/careers" className="hover:text-white">Careers</Link></li>
//             <li><Link to="/support" className="hover:text-white">Support</Link></li>
//             <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
//             <li className="hover:text-white cursor-pointer">Privacy Policy</li>
//             <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
//           </ul>
//         </div>

//         {/* USA & Canada */}
//         <div>
//           <h2 className="text-yellow-400 font-semibold text-lg mb-4">USA</h2>
//           <p className="text-sm leading-6">
//             7026 Koll Center Parkway, STE#211<br />
//             Pleasanton, CA 94566, USA
//           </p>
//           <p className="mt-2 text-sm">📧 maxzen@outlook.com</p>
//           <p className="text-sm">📞 +91 9392641383</p>

//           <h2 className="text-yellow-400 font-semibold text-lg mt-6 mb-4">Canada</h2>
//           <p className="text-sm leading-6">
//             30 Bertrand Ave, Unit B209,<br />
//             Scarborough, Ontario - M1L 2P5
//           </p>
//           <p className="text-sm">📞 +91 9392641383</p>
//         </div>

//         {/* India */}
//         <div>
//           <h2 className="text-yellow-400 font-semibold text-lg mb-4">India</h2>
//           <p className="text-sm leading-6">
//             PS Heights, Plot# A-28/1/11B/B,<br />
//             Road#15 Nacharam IDA,<br />
//             Hyderabad - 500076, Telangana
//           </p>
//           <p className="mt-2 text-sm">📧 info@ind.th.com</p>
//           <p className="text-sm">📞 99-564-6565/545</p>
//         </div>

//       </div>

//       {/* Bottom Bar */}
//       <div className="bg-slate-800 text-center py-4 text-sm">
//         © 2026 PathnSitu Biotechnologies Pvt Ltd. All Rights Reserved.
//       </div>

//     </footer>
//   )
// }

// export default Footer













import React from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">

        {/* Quick Links */}
        <div>
          <h2 className="text-yellow-400 font-semibold text-lg mb-6 uppercase tracking-wide">
            Quick Links
          </h2>

          <ul className="space-y-3 text-sm">
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link to="/careers" className="hover:text-white transition">Careers</Link></li>
            <li><Link to="/support" className="hover:text-white transition">Support</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact Us</Link></li>
            <li className="hover:text-white cursor-pointer transition">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer transition">Terms & Conditions</li>
          </ul>
        </div>

        {/* USA & Canada */}
        <div>
          <h2 className="text-yellow-400 font-semibold text-lg mb-6 uppercase tracking-wide">
            USA
          </h2>

          <p className="text-sm leading-6">
            7026 Koll Center Parkway, STE#211<br />
            Pleasanton, CA 94566, USA
          </p>

          <div className="mt-3 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-yellow-400" />
              <span>maxzen@outlook.com</span>
            </div>
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-yellow-400" />
              <span>+91 9392641383</span>
            </div>
          </div>

          <h2 className="text-yellow-400 font-semibold text-lg mt-8 mb-4 uppercase tracking-wide">
            Canada
          </h2>

          <p className="text-sm leading-6">
            30 Bertrand Ave, Unit B209,<br />
            Scarborough, Ontario - M1L 2P5
          </p>

          <div className="mt-2 flex items-center gap-2 text-sm">
            <FaPhoneAlt className="text-yellow-400" />
            <span>+91 9392641383</span>
          </div>
        </div>

        {/* India */}
        <div>
          <h2 className="text-yellow-400 font-semibold text-lg mb-6 uppercase tracking-wide">
            India
          </h2>

          <p className="text-sm leading-6">
            PS Heights, Plot# A-28/1/11B/B,<br />
            Road#15 Nacharam IDA,<br />
            Hyderabad - 500076, Telangana
          </p>

          <div className="mt-3 space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <FaEnvelope className="text-yellow-400" />
              <span>info@ind.th.com</span>
            </div>
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="text-yellow-400" />
              <span>99-564-6565/545</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-800 text-center py-5 text-sm border-t border-slate-700">
        © 2026 PathnSitu Biotechnologies Pvt Ltd. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;


