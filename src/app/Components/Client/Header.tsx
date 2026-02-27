"use client";
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: "Home", id: "home", href: "/" },
    { name: "About", id: "about", href: "/" },
    { name: "Services", id: "services", href: "/" },
    { name: "Portfolio", id: "portfolio", href: "/" },
    { name: "Contact", id: "contact", href: "/" },
    { name: "Team", id: "team", href: "/team" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div
          className="text-xl font-black tracking-widest text-[#c9a84c] cursor-pointer"
          onClick={() => scrollTo("home")}
        >
          SWOPNA <span className="text-white">CHITRA</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            return (
              <Link
                href={link.href}
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#c9a84c] transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#c9a84c] group-hover:width-full transition-all duration-300"></span>
              </Link>
            );
          })}

          <button
            onClick={() => scrollTo("contact")}
            className="bg-[#c9a84c] text-black px-6 py-2.5 rounded text-xs font-bold uppercase tracking-widest hover:bg-[#e8c87a] transition-all transform hover:-translate-y-0.5 shadow-lg shadow-[#c9a84c]/20"
          >
            Get Quote
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-[#0a0a0a] border-t border-white/5 overflow-hidden transition-all duration-300 ${
          mobileMenuOpen ? "max-h-screen py-6" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-6 space-y-4">
          {navLinks.map((link) => {
            return (
              <Link
                href={link.href}
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-left py-2 text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-[#c9a84c]"
              >
                {link.name}
              </Link>
            );
          })}
          <button
            onClick={() => scrollTo("contact")}
            className="bg-[#c9a84c] text-black w-full py-3 rounded text-sm font-bold uppercase tracking-widest"
          >
            Get Quote
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
