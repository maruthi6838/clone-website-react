import React from 'react'

const InnerBanner = ({ title }) => {
  return (
    <div className="relative">
      <img
        className="w-full h-72 object-cover brightness-75"
        src="/banner/innerbanner.png"
        alt="Inner Banner"
      />

      <h1 className="absolute inset-0 flex items-center justify-center 
                     text-white text-4xl font-bold tracking-wide">
        {title}
      </h1>
    </div>
  )
}

export default InnerBanner

