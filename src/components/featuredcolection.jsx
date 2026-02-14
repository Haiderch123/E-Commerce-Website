import React from 'react'

function Featuredcolection() {
  return (
    <div className="bg-white shadow-sm px-4 sm:px-6 lg:px-12 py-8">
  <h1 className="text-3xl font-semibold text-center mb-8">
    Featured Collection
  </h1>

  {/* Grid responsive */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    
    {[{
      img: "https://ivarclothing.com/cdn/shop/files/Brown_Classic_1.png?v=1760099462&width=533",
      title: "Jackets & Overlay 39"
    },{
      img: "https://ivarclothing.com/cdn/shop/files/White_Bottom.png?v=1761828052&width=533",
      title: "Bottoms 105"
    },{
      img: "https://ivarclothing.com/cdn/shop/files/ChatGPT_Image_Dec_10_2025_01_57_37_PMg.jpg?v=1765365755&width=533",
      title: "Full Sleeve Polos Collection 74"
    },{
      img: "https://ivarclothing.com/cdn/shop/files/Glacier_Grey_4c1fdc61-9608-4489-a682-2e2e47323594.png?v=1754314709&width=533",
      title: "IVAR® Premium Shirts 71"
    }].map((item, index) => (
      <div key={index} className="flex flex-col items-center">
        <img
          className="w-full h-auto max-w-sm sm:max-w-xs md:max-w-sm lg:max-w-xs transition-transform duration-300 transform hover:scale-105 cursor-pointer"
          src={item.img}
          alt={item.title}
        />
        <p className="text-xl mt-3 text-center">{item.title}</p>
      </div>
    ))}

  </div>
</div>

  )
}

export default Featuredcolection
