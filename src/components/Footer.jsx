import React from 'react'

function Footer() {
  return (
    <div className="bg-[#f8f8f8] py-12 px-4">

      {/* Top Section */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-8 max-w-7xl mx-auto">

        {/* Email Section */}
        <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-3">
          <input
            className="p-4 bg-white shadow-sm text-base sm:text-lg placeholder-black w-full sm:w-96 outline-none"
            type="text"
            placeholder="Enter your email"
          />
          <button className="bg-black text-white px-6 py-4">
            Send
          </button>
        </div>

        {/* Social Section */}
        <div className="text-center sm:text-left space-y-4">
          <p className="text-lg sm:text-xl leading-relaxed">
            Follow us on Social Media
          </p>
          <div className="flex justify-center sm:justify-start gap-4">
            <a href="https://www.facebook.com/ivarclothing">
              <img className="h-6 sm:h-7" src="/src/assets/facebook.png" alt="facebook" />
            </a>
            <a href="https://www.instagram.com/ivarclothingofficial/">
              <img className="h-6 sm:h-7" src="/src/assets/instagram.png" alt="instagram" />
            </a>
          </div>
        </div>

      </div>

      {/* Divider */}
      <div className="h-0.5 bg-gray-400 w-[90%] mx-auto my-10"></div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {/* Location Card */}
        <div className="bg-white shadow-sm rounded-sm p-6 text-center sm:text-left">
          <img
            className="h-24 mx-auto sm:mx-0 mb-4"
            src="/src/assets/location.png"
            alt="location"
          />
          <p className="leading-relaxed text-sm sm:text-base">
            Plot No 20-C BUKHARI COMMERCIAL Lane Number 14,
            D.H.A Phase 6 Bukhari Commercial Area Phase 6
            Defence Housing Authority, Karachi, 75500,
            Pakistan. Open Mon-Sun 12-10.
          </p>
        </div>

        {/* Store Links */}
        <div className="space-y-3 text-center sm:text-left">
          <h2 className="text-lg sm:text-xl font-medium">Store</h2>
          <p className="hover:underline cursor-pointer">Summer Collection</p>
          <p className="hover:underline cursor-pointer">Winter Collection</p>
          <p className="hover:underline cursor-pointer">Accessories</p>
          <p className="hover:underline cursor-pointer">Bottoms</p>
          <p className="hover:underline cursor-pointer">Footwear</p>
          <p className="hover:underline cursor-pointer">All Undergarments</p>
        </div>

        {/* Menu Links */}
        <div className="space-y-3 text-center sm:text-left">
          <h2 className="text-lg sm:text-xl font-medium">Menu</h2>
          <p className="hover:underline cursor-pointer">Home</p>
          <p className="hover:underline cursor-pointer">Contact Us</p>
          <p className="hover:underline cursor-pointer">Terms of Service</p>
          <p className="hover:underline cursor-pointer">Returns & Exchanges</p>
          <p className="hover:underline cursor-pointer">FAQs</p>
        </div>

      </div>

      {/* Copyright */}
      <p className="text-sm sm:text-base text-center mt-12">
        © 2025 ivarclothing
      </p>

    </div>
  )
}

export default Footer
