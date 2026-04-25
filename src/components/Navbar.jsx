import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React, { useRef, useState } from "react";

const Navbar = ({ isLoaded, cartCount = 0, onOpenCart }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navref = useRef(null)

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(()=>{
    if(!isLoaded) return;

    gsap.from(navref.current,{
      y:-100,
      duration:0.8,
      opacity:0,
    })
  },[isLoaded])

  const handleSearchClick = () => {
    if (typeof window !== "undefined") {
      const section = window.document.getElementById("drops");
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Drops", href: "#drops" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div ref={navref} className="w-full flex items-center justify-between px-2 md:px-10 relative">
      
      {/* Logo */}
      <div className="logo">
        <img className="h-10" src="/images/nike-logo.png" alt="Nike Logo" />
      </div>

      {/* Nav Links */}
      <div className="navlinks hidden md:flex bg-black/10 backdrop-blur-md p-1 rounded-full border border-white/10 items-center gap-2">
        {navLinks.map((link, index) => (
          <a
            key={link.label}
            href={link.href}
            className={index === 0
              ? "bg-white text-black py-3 px-5 rounded-full font-semibold text-sm hover:shadow-lg hover:shadow-white/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              : "text-white py-2 px-4 rounded-full hover:bg-white/10 transition-all duration-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            }
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Icons */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Search products"
          onClick={handleSearchClick}
          className="hidden md:inline-flex text-white text-xl bg-white/10 cursor-pointer hover:bg-white/20 py-2 px-3 rounded-full transition-all duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <i className="ri-search-line"></i>
        </button>

        <button
          type="button"
          aria-label="Open cart"
          onClick={onOpenCart}
          className="relative text-white text-xl bg-white/10 cursor-pointer hover:bg-white/20 py-2 px-3 rounded-full transition-all duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <i className="ri-shopping-bag-line"></i>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-white text-black text-[10px] font-black flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

        <button
          type="button"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="md:hidden text-white text-xl bg-white/10 cursor-pointer hover:bg-white/20 py-2 px-3 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <i className={isMobileMenuOpen ? "ri-close-line" : "ri-menu-line"}></i>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div id="mobile-nav-menu" className="md:hidden absolute top-16 right-0 left-0 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 z-50">
          <div className="flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={index === 0
                  ? "bg-white text-black py-3 px-4 rounded-xl font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  : "text-white py-3 px-4 rounded-xl hover:bg-white/10 transition-all duration-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                }
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
