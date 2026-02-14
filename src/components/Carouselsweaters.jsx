import React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const images = [
  "https://ivarclothing.com/cdn/shop/files/A4.png?v=1767776178&width=533",
  "https://ivarclothing.com/cdn/shop/files/Black_2_73897799-ba4e-442b-9152-6ab1f3652d47.png?v=1761641609&width=533",
  "https://ivarclothing.com/cdn/shop/files/Artboard_4_3.png?v=1764757508&width=533",
  "https://ivarclothing.com/cdn/shop/files/IMG_2130.jpg?v=1761829668&width=533",
  "https://ivarclothing.com/cdn/shop/files/IMG_2008.jpg?v=1761829484&width=533",
  "https://ivarclothing.com/cdn/shop/files/A1.png?v=1767776327&width=533",
    "https://ivarclothing.com/cdn/shop/files/Beige2_85a95f97-8d16-4eb4-86af-387d2ecce9c1.png?v=1765783236&width=533",
    "https://ivarclothing.com/cdn/shop/files/Artboard1SRPC2.png?v=1767795983&width=533",
    "https://ivarclothing.com/cdn/shop/files/Artboard_2SRPC2.png?v=1767798080&width=533",
]

function Carouselsweaters() {
  return (
    <div className="w-full px-3 mt-7">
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

export default Carouselsweaters

