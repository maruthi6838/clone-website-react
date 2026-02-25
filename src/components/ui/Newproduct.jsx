// import React from "react";

// const Newproduct = () => {
//   return (
//     <div className="bg-gray-200 py-16 px-6">

      
//       <div className="text-4xl font-bold text-teal-700 text-center mb-12">
//         Our Products
//       </div>

      
//       <div
//         className="relative max-w-7xl mx-auto h-[500px] bg-cover bg-center rounded-lg overflow-hidden"
//         // style={{ backgroundImage: `url(${bgImage})` }}
//       >
       
//         <div className="absolute inset-0 bg-black/50"></div>

        
//         <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 grid-rows-4 md:grid-rows-2 h-full text-white text-center">
          
//           <div className="flex items-center justify-center border border-white/30 hover:bg-black/40 transition">ANTIBODIES</div>
//           <div className="flex items-center justify-center border border-white/30 hover:bg-black/40 transition">DETECTION SYSTEMS</div>
//           <div className="flex items-center justify-center border border-white/30 hover:bg-black/40 transition">SPECIAL STAINS</div>
//           <div className="flex items-center justify-center border border-white/30 hover:bg-black/40 transition">ANCILLARIES</div>
//           <div className="flex items-center justify-center border border-white/30 hover:bg-black/40 transition">INSTRUMENTS</div>
//           <div className="flex items-center justify-center border border-white/30 hover:bg-black/40 transition">DIGITAL SCANNER & MICROSCOPE</div>
//           <div className="flex items-center justify-center border border-white/30 hover:bg-black/40 transition">TISSUE MICROARRAY</div>
//           <div className="flex items-center justify-center border border-white/30 hover:bg-black/40 transition">IMMUNOFLUORESCENCE</div>

//         </div>
//       </div>

//     </div>
//   );
// };

// export default Newproduct;










import React, { useState } from "react";

const products = [
  { title: "ANTIBODIES", image: "/banner/produ1.png" },
  { title: "DETECTION SYSTEMS", image: "/banner/produ2.png" },
  { title: "SPECIAL STAINS", image: "/banner/produ3.png" },
  { title: "ANCILLARIES", image: "/banner/produ4.png" },
  { title: "INSTRUMENTS", image: "/banner/produ5.png" },
  { title: "DIGITAL SCANNER & MICROSCOPE", image: "/banner/produ6.png" },
  { title: "TISSUE MICROARRAY", image: "/banner/produ7.png" },
  { title: "IMMUNOFLUORESCENCE", image: "/banner/produ8.png" },
];

const Newproduct = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="bg-gray-200 py-20">

      {/* Title */}
      <h2 className="text-4xl font-bold text-teal-700 text-center mb-12">
        Our Products
      </h2>

      {/* ONE Background Section */}
      <div
        className="relative max-w-7xl mx-auto h-[550px] bg-cover bg-center transition-all duration-0"
        style={{ backgroundImage: `url(${products[activeIndex].image})` }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Grid Text Overlay */}
        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 grid-rows-4 md:grid-rows-2 h-full text-white">

          {products.map((item, index) => (
            <div
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`
                flex items-center justify-center
                border border-white/20
                text-sm md:text-base tracking-widest
                cursor-pointer
                transition duration-100
                ${
                  activeIndex === index
                    ? "bg-black/50 font-semibold"
                    : "hover:bg-black/40"
                }
              `}
            >
              {item.title}
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Newproduct;

