import React from "react";
import { FcAbout } from "react-icons/fc";
import { GiSoapExperiment, GiSchoolBag, GiClassicalKnowledge } from "react-icons/gi";
import { MdOutlineSupportAgent } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { IoNewspaperOutline } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";

const Features = () => {
    return (
        <div className="flex flex-row py-10 justify-between">


            <div className="w-28 bg-orange-600 text-white flex flex-col items-center py-10 space-y-8">

                <div className="flex flex-col items-center text-sm cursor-pointer hover:scale-105 transition">
                    <FcAbout size={28} />
                    <span>About Us</span>
                </div>

                <div className="flex flex-col items-center text-sm cursor-pointer hover:scale-105 transition">
                    <GiSoapExperiment size={28} />
                    <span>Products</span>
                </div>

                <div className="flex flex-col items-center text-sm cursor-pointer hover:scale-105 transition">
                    <GiSchoolBag size={28} />
                    <span>Careers</span>
                </div>

                <div className="flex flex-col items-center text-sm cursor-pointer hover:scale-105 transition">
                    <MdOutlineSupportAgent size={28} />
                    <span>Support</span>
                </div>

                <div className="flex flex-col items-center text-sm cursor-pointer hover:scale-105 transition">
                    <FaPhoneAlt size={24} />
                    <span>Contact Us</span>
                </div>

                <div className="flex flex-col items-center text-sm cursor-pointer hover:scale-105 transition">
                    <IoNewspaperOutline size={28} />
                    <span>News & Events</span>
                </div>

                <div className="flex flex-col items-center text-sm cursor-pointer hover:scale-105 transition">
                    <GiClassicalKnowledge size={28} />
                    <span>Knowledge Share</span>
                </div>
            </div>
            <div className="col-sm-6 aboutleft"><img className="m-10" src="/banner/ban3.png" alt="" /></div>

            <div className="flex bg-gradient-to-r from-teal-700 to-teal-800 text-white px-16 py-20 ">

                <div className="max-w-4xl">


                    <h6 className="uppercase tracking-widest text-sm mb-4 opacity-80 ">
                        PathnSitu Biotechnologies
                    </h6>

                    <h1 className="text-4xl font-bold mb-6 leading-snug">
                        Your Advanced Tissue Pathology Partner
                    </h1>

                    <p className="text-gray-200 leading-relaxed mb-10">
                        PathnSitu Biotechnologies is a leading company in the supply of
                        high-quality immunohistochemistry products for tissue-based Cancer
                        Diagnosis. We provide highly specific and sensitive Antibodies,
                        Detection Kits, Histology Special Stains, Instruments, Reagents,
                        Buffers, Antibody Diluents, Positively Charged Slides and all the
                        Ancillaries required for Immunohistochemistry helping Pathologists
                        and Cancer Research Laboratories with an accurate Histology-based
                        Cancer Diagnosis.
                    </p>

                    <button className="flex items-center gap-3 border border-white px-6 py-3 hover:bg-white hover:text-teal-800 transition duration-300">
                        Read More About Us
                        <FaArrowRightLong />
                    </button>

                </div>
            </div>
        </div>
    );
};

export default Features;

