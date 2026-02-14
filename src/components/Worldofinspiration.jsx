import React from 'react'

function Worldofinspiration() {
  return (
    <div className="px-4">

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl font-semibold flex items-center justify-center mt-10 text-center">
        World of Inspiration
      </h1>

      {/* Videos Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10 max-w-7xl mx-auto">
        
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full aspect-[9/16] object-cover rounded-md"
          src="https://videomedia.vizupcommerce.com/ivarclothing.myshopify.com/generated_gif/snip-hex-5681411cd005409a865e5dfbeed61599.mp4"
        ></video>

        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full aspect-[9/16] object-cover rounded-md"
          src="https://videomedia.vizupcommerce.com/ivarclothing.myshopify.com/generated_gif/snip-hex-13ba3404a4504b71908776dc0b9581da.mp4"
        ></video>

        <video 
          autoPlay
          muted
          loop
          playsInline
          className="w-full aspect-[9/16] object-cover rounded-md"
          src="https://videomedia.vizupcommerce.com/ivarclothing.myshopify.com/generated_gif/snip-hex-5d6b590e69b443b9b72583bf824dfab9.mp4"
        ></video>

        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full aspect-[9/16] object-cover rounded-md"
          src="https://videomedia.vizupcommerce.com/ivarclothing.myshopify.com/generated_gif/snip-hex-9e9eac2b13ba4a448ab521fe94f38424.mp4"
        ></video>

      </div>

      {/* Button */}
      <div className="flex justify-center mt-10">
        <button className="border-2 bg-white text-black px-8 py-3 rounded-sm font-medium transition-all duration-300 hover:border-4 hover:border-black hover:cursor-pointer">
          Discover More On Instagram
        </button>
      </div>

    </div>
  )
}

export default Worldofinspiration
