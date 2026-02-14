import React from 'react'

function Herosection() {
  return (
  <div className="w-full h-screen overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      >
        <source
          src="https://cdn.shopify.com/videos/c/o/v/ffad6136a2274f799c4403569856b2b8.mp4"
          type="video/mp4"
        />
      </video>
    </div>
  );
}
export default Herosection

//       <video width="320" height="240" controls>
//   <source src="https://cdn.shopify.com/videos/c/o/v/ffad6136a2274f799c4403569856b2b8.mp4" type="video/mp4">
//   <source src="movie.ogg" type="video/ogg">
// Your browser does not support the video tag.
// </video>


