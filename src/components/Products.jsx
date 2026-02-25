

import React from "react";
import InnerBanner from "./ui/InnerBanner";
import { FaArrowRightLong } from "react-icons/fa6";

const productData = [
  {
    id: 1,
    title: "Primary Antibodies",
    image: "/banner/produ1.png",
  },
  {
    id: 2,
    title: "Detection Systems",
    image: "/banner/produ2.png",
  },
  {
    id: 3,
    title: "Special Stains",
    image: "/banner/produ3.png",
  },
  {
    id: 4,
    title: "Ancillaries",
    image: "/banner/produ4.png",
  },
  {
    id: 5,
    title: "Instruments",
    image: "/banner/produ5.png",
  },
  {
    id: 6,
    title: "Digital Scanner & Microscope",
    image: "/banner/produ6.png",
  },
  {
    id: 7,
    title: "Tissue Microarray",
    image: "/banner/produ7.png",
  },
  {
    id: 8,
    title: "Immunofluorescence",
    image: "/banner/produ8.png",
  },
];

const Products = () => {
  return (
    <div className="flex flex-col">
      <InnerBanner title="PRODUCTS" />

      <div className="bg-gray-100 py-20 px-6">
        <div className="max-w-7xl mx-auto grid  lg:grid-cols-2 gap-10">

          {productData.map((product) => (
            <div
              key={product.id}
              className="group bg-white shadow-md rounded-xl overflow-hidden hover:shadow-2xl transition duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-40 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {product.title}
                </h3>

                <button className="flex items-center gap-2 text-teal-700 font-medium hover:gap-3 transition-all">
                  View Products
                  <FaArrowRightLong />
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Products;
