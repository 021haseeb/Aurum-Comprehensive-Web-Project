import React from "react";
import { Link } from "react-router-dom";

function NavMenu() {
  return (
    <div className="hidden md:hidden lg:hidden xl:hidden 2xl:block absolute top-[80px]  right-0 rounded-md border-t-[10px] shadow-xl bg-white border-t-blue-400 text-black p-2">
      <div className=" w-full md:w-auto z-20 lg:min-w-[1100px] bg-white p-4">
        <ul className="z-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <li className="col-span-1 w-full whitespace-nowrap">
            <Link
              data-active=""
              aria-current="page"
              className="group inline-flex items-center rounded-md bg-background px-4 transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-2 text-base font-semibold"
              to="/t-shirts/"
              data-radix-collection-item=""
            >
              T-Shirts
            </Link>
            <ul className="flex flex-col border-t">
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/t-shirts/short-sleeve/"
                  data-radix-collection-item=""
                >
                  Short Sleeve T-Shirts
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/t-shirts/long-sleeve/"
                  data-radix-collection-item=""
                >
                  Long Sleeve T-Shirts
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/t-shirts/dri/"
                  data-radix-collection-item=""
                >
                  Performance Shirts
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/t-shirts/tri-blend/"
                  data-radix-collection-item=""
                >
                  Soft Tri-Blend T-Shirts
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/t-shirts/tank-tops/"
                  data-radix-collection-item=""
                >
                  Tank Tops &amp; Sleeveless
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/t-shirts/tie-dye/"
                  data-radix-collection-item=""
                >
                  Tie Dye T-Shirts
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/womens/t-shirts/"
                  data-radix-collection-item=""
                >
                  Women's T-Shirts
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/kids/t-shirts/"
                  data-radix-collection-item=""
                >
                  Kids' T-Shirts
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  data-active=""
                  aria-current="page"
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/t-shirts/"
                  data-radix-collection-item=""
                >
                  View All T-Shirts
                </Link>
              </li>
            </ul>
          </li>
          <li className="col-span-1 w-full whitespace-nowrap">
            <Link
              className="group inline-flex items-center rounded-md bg-background px-4 transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-2 text-base font-semibold"
              to="/catalog/"
              data-radix-collection-item=""
            >
              Apparel
            </Link>
            <ul className="flex flex-col border-t">
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/hoodies/"
                  data-radix-collection-item=""
                >
                  Hoodies
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/sweatshirts/"
                  data-radix-collection-item=""
                >
                  Sweatshirts
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/hats/"
                  data-radix-collection-item=""
                >
                  Hats
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/Linkctivewear/"
                  data-radix-collection-item=""
                >
                  Activewear
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/team-uniforms/"
                  data-radix-collection-item=""
                >
                  Team Uniforms
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/polo-shirts/"
                  data-radix-collection-item=""
                >
                  Polos
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/jackets/"
                  data-radix-collection-item=""
                >
                  Jackets
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/business-apparel/"
                  data-radix-collection-item=""
                >
                  Business Apparel
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/workwear/"
                  data-radix-collection-item=""
                >
                  Workwear
                </Link>
              </li>
            </ul>
          </li>
          <li className="col-span-1 w-full whitespace-nowrap">
            <Link
              className="group inline-flex items-center rounded-md bg-background px-4 transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-2 text-base font-semibold"
              to="/promotional-products/"
              data-radix-collection-item=""
            >
              Promo Products
            </Link>
            <ul className="flex flex-col border-t">
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/Linkprons/"
                  data-radix-collection-item=""
                >
                  Aprons
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/bags/"
                  data-radix-collection-item=""
                >
                  Bags
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/drinkware/"
                  data-radix-collection-item=""
                >
                  Drinkware
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/office/"
                  data-radix-collection-item=""
                >
                  Office
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/health-beauty/"
                  data-radix-collection-item=""
                >
                  Health &amp; Beauty
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/home-diy/"
                  data-radix-collection-item=""
                >
                  Home &amp; DIY
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/outdoor-sport/"
                  data-radix-collection-item=""
                >
                  Outdoor &amp; Sport
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/technology/"
                  data-radix-collection-item=""
                >
                  Technology
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/promotional-products/"
                  data-radix-collection-item=""
                >
                  All Promo Products
                </Link>
              </li>
            </ul>
          </li>
          <li className="col-span-1 w-full whitespace-nowrap">
            <Link
              className="group inline-flex items-center rounded-md bg-background px-4 transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-2 text-base font-semibold"
              to="/brands/"
              data-radix-collection-item=""
            >
              Brands
            </Link>
            <ul className="flex flex-col border-t">
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/brands/Linkdidas/"
                  data-radix-collection-item=""
                >
                  Adidas
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/brands/carhartt/"
                  data-radix-collection-item=""
                >
                  Carhartt
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/brands/champion/"
                  data-radix-collection-item=""
                >
                  Champion
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/brands/comfort-colors/"
                  data-radix-collection-item=""
                >
                  Comfort Colors
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/brands/eddie-bauer/"
                  data-radix-collection-item=""
                >
                  Eddie Bauer
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/brands/nike/"
                  data-radix-collection-item=""
                >
                  Nike
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/brands/peter-millar/"
                  data-radix-collection-item=""
                >
                  Peter Millar
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/brands/the-north-face/"
                  data-radix-collection-item=""
                >
                  The North Face
                </Link>
              </li>
              <li className="w-full whitespace-nowrap">
                <Link
                  className="group inline-flex items-center rounded-md bg-background px-4 text-sm transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 h-auto w-full justify-start py-1 font-normal"
                  to="/brands/under-armour/"
                  data-radix-collection-item=""
                >
                  Under Armour
                </Link>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default NavMenu;
