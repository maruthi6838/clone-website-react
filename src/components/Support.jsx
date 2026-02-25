import React from 'react'
import InnerBanner from './ui/InnerBanner'
import { Download } from "lucide-react"

const supportData = [
  {
    id: 1,
    title: "For Technical Queries:",
    email: "Techsupport@Pathnsitu.Com"
  },
  {
    id: 2,
    title: "For Ordering:",
    email: "Orders@Pathnsitu.Com"
  },
  {
    id: 3,
    title: "For Customer Support:",
    email: "Customerservice@Pathnsitu.Com"
  }
]

function Support() {
  return (
    <div className="flex flex-col">
      <InnerBanner title="SUPPORT" />

      <div className="bg-gray-100 py-16 px-6 md:px-20 text-center">

        
        <h1 className="text-3xl md:text-4xl font-bold text-teal-700 mb-8">
          CLICK ON DOWNLOAD FOR MARKETING MATERIAL
        </h1>

        
        <div className="flex justify-center mb-10">
          <button className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-xl font-semibold transition duration-300 shadow-lg">
            <Download size={28} />
            DOWNLOAD
          </button>
        </div>

       
        <p className="max-w-4xl mx-auto text-gray-800 text-lg leading-relaxed mb-12">
          Our each day We dedicate towards your satisfaction Connect us in Email,
          Phone, Fax. We will always be there to serve at your convenience
        </p>

        
        <div className="max-w-3xl mx-auto space-y-6 text-lg">

          {supportData.map((support) => (
            <div key={support.id} className="flex justify-center gap-4">
              <span className="font-semibold text-gray-900">
                {support.title}
              </span>

              <a
                href={`mailto:${support.email}`}
                className="text-teal-700 font-semibold underline hover:text-teal-900"
              >
                {support.email}
              </a>
            </div>
          ))}

        </div>

      </div>
    </div>
  )
}

export default Support
