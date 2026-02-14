import React from 'react'

function Customerssaying() {
  return (
    <div className="bg-[#f8f8f8] py-16 px-4">

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl font-semibold text-center">
        What Our Customers Are Saying
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 max-w-7xl mx-auto">

        {/* Card 1 */}
        <div className="bg-white shadow-sm rounded-sm p-6 transition-transform duration-300 hover:scale-105 cursor-pointer">
          <div className="flex justify-center gap-1">
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
          </div>

          <p className="leading-relaxed mt-6 text-center text-sm sm:text-base">
            I ordered this for daily wear and honestly it's very comfortable.
            Fabric is soft and keeps me warm without feeling bulky.
          </p>

          <div className="text-center mt-6">
            <h2 className="text-lg font-medium">Kashif Khan</h2>
            <p className="text-gray-500">Karachi</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white shadow-sm rounded-sm p-6 transition-transform duration-300 hover:scale-105 cursor-pointer">
          <div className="flex justify-center gap-1">
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
          </div>

          <p className="leading-relaxed mt-6 text-center text-sm sm:text-base">
            I ordered this for daily wear and honestly it's very comfortable.
            Fabric is soft and keeps me warm without feeling bulky.
          </p>

          <div className="text-center mt-6">
            <h2 className="text-lg font-medium">Saqlain</h2>
            <p className="text-gray-500">Faisalabad</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white shadow-sm rounded-sm p-6 transition-transform duration-300 hover:scale-105 cursor-pointer">
          <div className="flex justify-center gap-1">
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
          </div>

          <p className="leading-relaxed mt-6 text-center text-sm sm:text-base">
            I ordered this for daily wear and honestly it's very comfortable.
            Fabric is soft and keeps me warm without feeling bulky.
          </p>

          <div className="text-center mt-6">
            <h2 className="text-lg font-medium">Saad Ali</h2>
            <p className="text-gray-500">Lahore</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white shadow-sm rounded-sm p-6 transition-transform duration-300 hover:scale-105 cursor-pointer">
          <div className="flex justify-center gap-1">
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
            <img className="h-5" src="/src/assets/starimg.png" alt="star" />
          </div>

          <p className="leading-relaxed mt-6 text-center text-sm sm:text-base">
            I ordered this for daily wear and honestly it's very comfortable.
            Fabric is soft and keeps me warm without feeling bulky.
          </p>

          <div className="text-center mt-6">
            <h2 className="text-lg font-medium">Mujtaba</h2>
            <p className="text-gray-500">Bahawalpur</p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Customerssaying
