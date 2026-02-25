import React from "react";
import { ArrowRight } from "lucide-react";

const Events = () => {
    return (
        <div className="bg-gray-200 py-20 px-6">

            
            <div className="text-center mb-14">
                <h1 className="text-4xl font-bold text-teal-700">
                    Latest News, Events & Blogs
                </h1>
            </div>

            
            <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

                
                <div className="bg-white shadow-md p-8 relative hover:shadow-xl transition duration-300">
                    <p className="absolute top-6 left-6 bg-yellow-400 text-black text-sm px-4 py-1 font-medium">
                        January 02, 2026
                    </p>

                    <b className="block text-2xl text-gray-800 mt-14 mb-6">
                        ART OF HISTOLOGY 2026
                    </b>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                        Welcome to the Art of Histology 2026, an exciting celebration by
                        PathnSitu that highlights the skill, creativity, and precision
                    </p>

                    <button className="flex items-center gap-3 border border-teal-600 text-teal-600 px-6 py-2 hover:bg-teal-600 hover:text-white transition duration-300">
                        Learn More
                        <ArrowRight size={18} />
                    </button>
                </div>

                
                <div className="bg-white shadow-md p-8 relative hover:shadow-xl transition duration-300">
                    <p className="absolute top-6 left-6 bg-yellow-400 text-black text-sm px-4 py-1 font-medium">
                        January 02, 2026
                    </p>

                    <b className="block text-2xl text-gray-800 mt-14 mb-6">
                        ART OF HISTOLOGY 2026
                    </b>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                        Welcome to the Art of Histology 2026, an exciting celebration by
                        PathnSitu that highlights the skill, creativity, and precision
                    </p>

                    <button className="flex items-center gap-3 border border-teal-600 text-teal-600 px-6 py-2 hover:bg-teal-600 hover:text-white transition duration-300">
                        Learn More
                        <ArrowRight size={18} />
                    </button>
                </div>

                
                <div className="bg-white shadow-md p-8 relative hover:shadow-xl transition duration-300">
                    <p className="absolute top-6 left-6 bg-yellow-400 text-black text-sm px-4 py-1 font-medium">
                        January 02, 2026
                    </p>

                    <b className="block text-2xl text-gray-800 mt-14 mb-6">
                        ART OF HISTOLOGY 2026
                    </b>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                        Welcome to the Art of Histology 2026, an exciting celebration by
                        PathnSitu that highlights the skill, creativity, and precision
                    </p>

                    <button className="flex items-center gap-3 border border-teal-600 text-teal-600 px-6 py-2 hover:bg-teal-600 hover:text-white transition duration-300">
                        Learn More
                        <ArrowRight size={18} />
                    </button>
                </div>

            </div>

            
            <div className="text-center mt-16">
                <button className="bg-orange-600 text-white px-10 py-4 flex items-center gap-3 mx-auto hover:bg-orange-700 transition duration-300">
                    View All News, Events & Blogs
                    <ArrowRight size={20} />
                </button>
            </div>

        </div>
    );
};

export default Events;
