
import React from "react";

const videoData = [
  {
    id: 1,
    title: "Embedding center with Cooling",
    url: "https://www.youtube.com/embed/sWhqqiJuypA?si=HzXywq6f5NZj9UOf",
  },
  {
    id: 2,
    title: "Caliber30 Fully Automated",
    url: "https://www.youtube.com/embed/k_-PvLgr1c0?si=sUxSP-MNXYxk4jsp",
  },
  {
    id: 3,
    title: "FlexiGross Smart Generation",
    url: "https://www.youtube.com/embed/M41dsbRO6dQ?si=O6GzKMxrGmTpfgPx",
  },
];

const Videos = () => {
  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
    
        <h2 className="text-4xl font-bold text-center text-teal-700 mb-12">
          Videos
        </h2>


        <div className="grid md:grid-cols-3 gap-8">
          {videoData.map((video) => (
            <div
              key={video.id}
              className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transition duration-300"
            >

              <iframe width="410" height="300" 
              src={video.url}
               title="YouTube video player" frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerzPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
             
            </div>
          ))}
        </div>

        {/* <div className="flex justify-center mt-8 space-x-3">
          <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
        </div> */}

      </div>
    </section>
  );
};

export default Videos;

