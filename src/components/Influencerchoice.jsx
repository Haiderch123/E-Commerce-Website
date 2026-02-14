import React from 'react'

function Influencerchoice() {
  return (
    <div className="px-4 py-12">
        <h1 className="text-3xl sm:text-4xl font-semibold text-center">
        Influencers First Choice
      </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto">
        
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full aspect-[9/16] object-cover rounded-md"
          src="https://videomedia.vizupcommerce.com/ivarclothing.myshopify.com/generated_gif/snip-hex-43a2a73e734043a899bbc887df222423.mp4"
        ></video>

        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full aspect-[9/16] object-cover rounded-md"
          src="https://videomedia.vizupcommerce.com/ivarclothing.myshopify.com/generated_gif/snip-hex-1d686bae6dd9496eb61e7f4999e97751.mp4"
        ></video>

        <video 
          autoPlay
          muted
          loop
          playsInline
          className="w-full aspect-[9/16] object-cover rounded-md"
          src="https://videomedia.vizupcommerce.com/ivarclothing.myshopify.com/generated_gif/snip-hex-74402bf8961f4d73a09388ba758eac48.mp4"
        ></video>

      </div>

    </div>
  )
}

export default Influencerchoice
