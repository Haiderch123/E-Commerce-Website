import React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const images = [
  "https://ivarclothing.com/cdn/shop/files/White_2_a61d67fb-3235-4659-8859-cf851d4414d3.png?v=1760707591&width=533",
  "https://ivarclothing.com/cdn/shop/files/Black_2_3e64b3ba-9302-4dc4-bc88-616e852dac2f.png?v=1760708204&width=533",
  "https://ivarclothing.com/cdn/shop/files/Gemini_Generated_Image_tuep70tuep70tuep_1.png?v=1765547282&width=533",
  "https://ivarclothing.com/cdn/shop/files/Tan_Brown_Maverick_2.png?v=1766479747&width=533",
  "https://ivarclothing.com/cdn/shop/files/Olive_Green_2_3b089a57-c8da-453e-bf5c-e1771be91d15.png?v=1760708500&width=533",
  
  "https://ivarclothing.com/cdn/shop/files/White_2_a61d67fb-3235-4659-8859-cf851d4414d3.png?v=1760707591&width=533",
  "https://ivarclothing.com/cdn/shop/files/Black_2_3e64b3ba-9302-4dc4-bc88-616e852dac2f.png?v=1760708204&width=533",
  "https://ivarclothing.com/cdn/shop/files/Gemini_Generated_Image_tuep70tuep70tuep_1.png?v=1765547282&width=533",
  "https://ivarclothing.com/cdn/shop/files/Tan_Brown_Maverick_2.png?v=1766479747&width=533",
  "https://ivarclothing.com/cdn/shop/files/Olive_Green_2_3b089a57-c8da-453e-bf5c-e1771be91d15.png?v=1760708500&width=533",


]

function Carouselitems() {
  return (
    <div className="w-full px-3 mt-5">
      <Carousel
        opts={{ align: "start" }}
        className="w-full relative"
      >
        <CarouselContent className="-ml-4">
          {images.map((img, index) => (
            <CarouselItem
              key={index}
              className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
            >
              {/* CARD */}
              <div className="bg-white rounded-lg overflow-hidden">
                <img
                  src={img}
                  alt="Product"
                  className="w-full h-[320px] object-contain"
                />
              </div>
            </CarouselItem>
          ))}
       
        </CarouselContent>

        {/* Arrows */}
        <CarouselPrevious className="left-2  " />
        
        <CarouselNext className="right-2" />
      </Carousel>
    </div>
  )
}

export default Carouselitems
