import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";

import { Menu, X } from "lucide-react";
import React, { useState } from "react";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white shadow-sm">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 md:px-10 h-16 md:h-20">
        
        {/* Logo */}
        <div className="font-bold text-xl md:text-2xl">
          I V A R
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:block">
                  <NavigationMenu
          viewport={false}
          className="relative"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          <NavigationMenuList className="flex gap-2 md:gap-4 whitespace-nowrap">

            {/* Summer */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm md:text-base">
                Summer
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-48">
                  <li><NavigationMenuLink href="#">T-shirts</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">Polos</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">Shirts</NavigationMenuLink></li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Winter */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm md:text-base">
                Winter
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-48">
                  <li><NavigationMenuLink href="#">Jackets & Overlay</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">Sweaters & Polos</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">Winters Bottoms</NavigationMenuLink></li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Footwear */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm md:text-base">
                Footwear
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-48">
                  <li><NavigationMenuLink href="#">Shoes</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">Slippers</NavigationMenuLink></li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Undergarments */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm md:text-base">
                Undergarments
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-48">
                  <li><NavigationMenuLink href="#">Boxers</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">Vests</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">Briefs</NavigationMenuLink></li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Special */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm md:text-base">
                Special
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-48">
                  <li><NavigationMenuLink href="#">Winter Collection</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">Summer Collection</NavigationMenuLink></li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* New Arrival */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm md:text-base">
                New Arrival
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-48">
                  <li><NavigationMenuLink href="#">New Jackets</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">New Shoes</NavigationMenuLink></li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Accessories */}
            <NavigationMenuItem>
              <NavigationMenuTrigger className="text-sm md:text-base">
                Accessories
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-48">
                  <li><NavigationMenuLink href="#">Product 1</NavigationMenuLink></li>
                  <li><NavigationMenuLink href="#">Product 2</NavigationMenuLink></li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

          </NavigationMenuList>
        </NavigationMenu>

        </div>

        {/* Hamburger Icon (Mobile) */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-4 pb-6 space-y-4 border-t">

          <div>
            <p className="font-semibold">Summer</p>
            <ul className="ml-4 space-y-1 text-sm">
              <li>T-shirts</li>
              <li>Polos</li>
              <li>Shirts</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold">Winter</p>
            <ul className="ml-4 space-y-1 text-sm">
              <li>Jackets</li>
              <li>Sweaters</li>
              <li>Bottoms</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold">Footwear</p>
            <ul className="ml-4 space-y-1 text-sm">
              <li>Shoes</li>
              <li>Slippers</li>
            </ul>
          </div>

        </div>
      )}
    </div>
  );
}

export default Header;
