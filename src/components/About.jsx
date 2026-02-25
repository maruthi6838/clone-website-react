import React from 'react'
import InnerBanner from './ui/InnerBanner'

const About = () => {
  return (
    <div className="flex flex-col">


      <InnerBanner title="ABOUT US" />


      <div className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-green-600 text-2xl font-semibold mb-6">
          Your Advanced Tissue Pathology Partner
        </h2>

        <p className="text-gray-700 leading-8 mb-6">
          PathnSitu Biotechnologies is a leading manufacturer in the supply of high-quality products for tissue-based Cancer Diagnosis. 
          Our team consists of world class scientific advisors and hands-on technical advisors that bring over two decades of global tissue diagnostics experience directly to the customer.
        </p>

        <p className="text-gray-700 leading-8 mb-6">
          We are One Stop Solution for all tissue pathology requirements including Histology Equipments, FITC Antibodies, Tissue Microarray, Histology Stains and complete end to end solution for Immunohistochemistry.
        </p>

        <p className="text-gray-700 leading-8">
          Our aim is to make cancer diagnosis effective and affordable to all our customers.
        </p>

      </div>

  
      <div className="flex justify-center pb-16">
        <img 
          className="max-w-5xl rounded-lg shadow-lg" 
          src="/banner/aboutban2.png" 
          alt="About Secondary Banner" 
        />
      </div>

    </div>
  )
}

export default About
