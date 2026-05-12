"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Sparkles } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Portfolio", href: "/portfolio" },
    // { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/40 backdrop-blur-xl border-b border-white/20 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex justify-between items-center">
          <Link href="/" className="group relative flex items-center gap-2">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12">
              <Image
                src="/logo.png" 
                alt="StudioX Logo"
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-[#6E6E6E] hover:text-[#1F1F1F] transition-colors duration-300 text-sm font-medium tracking-tight group"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-[#E89A6B] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}

            <Link 
              href="/book" 
              className="px-6 py-2.5 rounded-full bg-[#1F1F1F] text-[#EAE4DF] font-medium text-sm transition-all duration-300 hover:bg-[#E89A6B] hover:scale-[1.02] active:scale-95 shadow-sm"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative w-10 h-10 flex items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/40 hover:bg-white/30 transition-all duration-300 shadow-sm"
              aria-label="Toggle menu"
            >
              <div className={`transition-transform duration-300 ${isOpen ? "rotate-90" : "rotate-0"}`}>
                {isOpen ? <X className="w-5 h-5 text-[#1F1F1F]" /> : <Menu className="w-5 h-5 text-[#1F1F1F]" />}
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white/80 backdrop-blur-2xl border-t border-white/20 px-6 py-8 shadow-xl">
            <nav className="flex flex-col gap-5">
              {navLinks.map((link, index) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-[#6E6E6E] hover:text-[#1F1F1F] py-2 text-lg font-medium transition-colors duration-300 ${
                    isOpen ? "animate-slideIn" : ""
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              <Link 
                href="/book" 
                className="mt-4 px-6 py-4 rounded-full bg-[#1F1F1F] text-[#EAE4DF] font-medium text-center transition-all duration-300 active:scale-95"
              >
                Book Now
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideIn {
          animation: slideIn 0.4s ease-out forwards;
        }
      `}</style>
    </>
  );
}