import React from "react";

const NewProducts = () => {
  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        
        <div>
          <img
            src="/navbar/img.png"
            alt="Lab"
            className="w-full h-full object-cover rounded-lg shadow-lg"
          />
        </div>

        <div>
          
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-teal-700">
              Newly Launched Products
            </h2>

            <a
              href="#"
              className="text-orange-500 font-medium flex items-center gap-2 hover:gap-3 transition-all duration-300"
            >
              View All Products →
            </a>
          </div>

          
          <div className="grid sm:grid-cols-2 gap-6">
            
            {[
              "QR LABEL PRINTING",
              "flexigross - Smart",
              "Caliber30-Fully Au",
              "Slide Dryer (PS-SD)",
              "Water Bath (PS-WB)",
              "Tissue Processor-T",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-200 p-6 rounded-lg shadow hover:shadow-xl transition duration-300"
              >
                <div className="w-4 h-4 bg-yellow-500 rounded-full mb-4"></div>
                <p className="font-semibold text-gray-800">{item}</p>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};

export default NewProducts;
