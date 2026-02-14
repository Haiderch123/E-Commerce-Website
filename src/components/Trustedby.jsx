import React from 'react'

function Trustedby() {
  return (
    <div className="px-4">
      <h1 className="text-3xl sm:text-4xl font-semibold flex items-center justify-center mt-10 text-center">
        Trusted By
      </h1>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 mt-14 sm:mt-20">
        <div className="flex flex-col items-center text-center max-w-sm">
          <img 
            className="w-40 sm:w-48 h-auto object-contain mb-4"
            src="https://ivarclothing.com/cdn/shop/files/fhm_logo_png.webp?v=1763040427"
            alt="logo"
          />
          <em className="font-normal leading-6 sm:leading-7 text-base sm:text-xl">
            "Bring's Old Money Aesthetic <br />
            Home. From Classic Threads to <br />
            <span className="block">Quiet Luxury."</span>
          </em>
        </div>
       <div className="hidden sm:block bg-gray-300 w-0.5 h-24"></div>
        <div className="block sm:hidden bg-gray-300 h-0.5 w-24"></div>
        <div className="flex flex-col items-center text-center max-w-sm">
          <img 
            className="w-40 sm:w-48 h-auto object-contain mb-4"
            src="https://ivarclothing.com/cdn/shop/files/images_2.webp?v=1763041419"
            alt="logo"
          />
          <em className="font-normal leading-6 sm:leading-7 text-base sm:text-xl">
            "Every fit crafted for comfort and <br />
            everyday style — from essential <br />
            <span className="block">denim to refined polos."</span>
          </em>
        </div>

      </div>
    </div>
  )
}

export default Trustedby
