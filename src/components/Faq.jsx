import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import React from 'react'

function Faq() {
  return (
    
    <div className="flex justify-center px-4 py-14 ">
        
      <div className="w-full max-w-2xl">
<h1 className="flex items-center justify-center text-3xl font-bold mb-10">FAQ</h1>
        <Accordion type="single" collapsible defaultValue="item-1">

          <AccordionItem value="item-1" className="border-none space-y-5">
            <AccordionTrigger className="border-2 rounded-none border-black px-4 py-6 text-xl font-bold">
              What’s My Size?
            </AccordionTrigger>
            <AccordionContent className="pt-5 text-gray-700 text-lg leading-relaxed">
              "Use our size chart on each product page for an ideal fit.
              If you’re between sizes or need help, our team is just a message away."
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="border-none space-y-5">
            <AccordionTrigger className="border-2 rounded-none border-black px-4 py-6 text-xl font-bold">
              Delivery Time
            </AccordionTrigger>
            <AccordionContent className="pt-5 text-gray-700 text-lg leading-relaxed">
              "Orders are dispatched swiftly and delivered within 3–5 working days (within Pakistan)."
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="border-none space-y-5">
            <AccordionTrigger className="border-2 rounded-none border-black px-4 py-6 text-xl font-bold">
              What Is Your Return And Exchange Policy?
            </AccordionTrigger>
            <AccordionContent className="pt-5 text-gray-700 text-lg leading-relaxeds">
             "Returns & exchanges accepted within 14 days of delivery.
              Items must be unwashed, unworn and in original packaging."
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4" className="border-none space-y-5">
            <AccordionTrigger className="border-2 rounded-none border-black px-4 py-6 text-xl font-bold">
            How Long Does Delivery Take?
            </AccordionTrigger>
            <AccordionContent className="pt-5 text-gray-700 text-lg leading-relaxeds">
             “From confirmation to your door: typically 3–5 working days in Pakistan.”
            </AccordionContent>
          </AccordionItem>
          

        </Accordion>

      </div>
    </div>
  )
}

export default Faq
