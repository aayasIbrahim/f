"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "How to start" },
  { label: "Services", hasDropdown: true },
  { label: "Technologies", hasDropdown: true },
  { label: "Careers" },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 shadow-md bg-white z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-6 py-2">
        {/* Left Logo */}
        <div className="flex-shrink-0">
          <Image src="/logo.png" alt="Logo" width={150} height={50} />
        </div>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex space-x-8 text-gray-800 font-medium text-lg">
          {navLinks.map((link, index) => (
            <li
              key={index}
              className="flex items-center space-x-1 hover:text-black cursor-pointer transition-colors duration-300"
            >
              <span>{link.label}</span>
              {link.hasDropdown && <ChevronDown size={18} strokeWidth={2} />}
            </li>
          ))}
        </ul>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="flex items-center px-6 py-3 rounded-lg border border-2 hover:bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 hover:text-white font-semibold hover: transi-all duration-300">
            <span>Build a Team</span>
            <ArrowRight size={18} strokeWidth={2} className="ml-2" />
          </button>
          <a
            href="#"
            className="text-gray-800 hover:text-black transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-800 focus:outline-none"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg rounded-b-xl overflow-hidden">
          <ul className="flex flex-col space-y-3 px-4 py-6 text-gray-800">
            {navLinks.map((link, index) => (
              <li
                key={index}
                className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-100 hover:shadow-sm transition-all duration-300 cursor-pointer"
              >
                <span className="font-medium">{link.label}</span>
                {link.hasDropdown && <ChevronDown size={18} strokeWidth={2} />}
              </li>
            ))}
            <li>
              <button className="flex items-center justify-center w-full px-5 py-3 rounded-lg shadow-md bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white font-semibold hover:scale-105 hover:shadow-xl transition-all duration-300">
                <span>BUILD A TEAM</span>
                <ArrowRight size={18} strokeWidth={2} className="ml-2" />
              </button>
            </li>
            <li>
              <a
                href="#"
                className="block text-center px-5 py-3 rounded-lg hover:bg-gray-100 hover:shadow-sm transition-all duration-300 font-medium"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
export default Navbar;
