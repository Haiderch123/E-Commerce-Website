import React from 'react'

function Freeshipping() {
  return (
    <div className="bg-white shadow-sm py-10 px-4">

      <div className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 max-w-6xl mx-auto">

        {/* Item 1 */}
        <div className="text-center max-w-xs">
          <img
            className="mx-auto mb-4 w-12 sm:w-14"
            src="https://ivarclothing.com/cdn/shop/files/Frame_113.webp?v=1763044928"
            alt="Free Shipping"
          />
          <h2 className="text-lg sm:text-xl font-semibold">
            Free Shipping
          </h2>
          <p className="mt-3 text-gray-700 text-sm sm:text-base leading-relaxed">
            Get free shipping on all orders <br />
            above Rs.1999
          </p>
        </div>

        {/* Divider */}
        <div className="hidden sm:block bg-black w-0.5 h-20"></div>
        <div className="block sm:hidden bg-black h-0.5 w-20"></div>

        {/* Item 2 */}
        <div className="text-center max-w-xs">
          <img
            className="mx-auto mb-4 w-12 sm:w-14"
            src="https://ivarclothing.com/cdn/shop/files/Frame_113_1.webp?v=1763044929"
            alt="Free Returns"
          />
          <h2 className="text-lg sm:text-xl font-semibold">
            Free Returns
          </h2>
          <p className="mt-3 text-gray-700 text-sm sm:text-base leading-relaxed">
            You can return any product <br />
            within 14 days without any charges
          </p>
        </div>

        {/* Divider */}
        <div className="hidden sm:block bg-black w-0.5 h-20"></div>
        <div className="block sm:hidden bg-black h-0.5 w-20"></div>

        {/* Item 3 */}
        <div className="text-center max-w-xs">
          <img
            className="mx-auto mb-4 w-12 sm:w-14"
            src="https://ivarclothing.com/cdn/shop/files/Frame_113_2.webp?v=1763044929"
            alt="Money Back Guarantee"
          />
          <h2 className="text-lg sm:text-xl font-semibold">
            Money Back Guarantee
          </h2>
          <p className="mt-3 text-gray-700 text-sm sm:text-base leading-relaxed">
            In case you are not fully satisfied <br />
            with your product
          </p>
        </div>

      </div>
    </div>
  )
}

export default Freeshipping
