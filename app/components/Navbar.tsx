"use client";

import { useState } from "react";
import { FaMicrochip } from "react-icons/fa6";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass backdrop-blur-xl border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">

          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-600 via-blue-500 to-cyan-400 flex items-center justify-center glow">

            <FaMicrochip className="text-white text-xl" />

          </div>

          <div>

            <h1 className="text-2xl font-bold tracking-widest">
              INFO<span className="gradient-text">CERA</span>
            </h1>

            <p className="text-[10px] text-gray-400 uppercase tracking-[0.25em]">
              Seamless Connections
            </p>

          </div>

        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-gray-300">

          <a href="#home" className="hover:text-white transition">
            Home
          </a>

          <a href="#services" className="hover:text-white transition">
            Services
          </a>

          <a href="#projects" className="hover:text-white transition">
            Products
          </a>

          <a href="#technologies" className="hover:text-white transition">
            Technologies
          </a>

          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>

        </div>

        {/* Desktop Button */}
        <button className="hidden md:block bg-gradient-to-r from-violet-600 to-blue-500 hover:scale-105 transition px-5 py-2.5 rounded-2xl glow font-medium">

          Consultation

        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl"
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden px-6 pb-6">

          <div className="glass glow rounded-3xl p-6 flex flex-col gap-6 text-gray-300">

            <a href="#home" className="hover:text-white transition">
              Home
            </a>

            <a href="#services" className="hover:text-white transition">
              Services
            </a>

            <a href="#projects" className="hover:text-white transition">
              Products
            </a>

            <a href="#technologies" className="hover:text-white transition">
              Technologies
            </a>

            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>

            <button className="bg-gradient-to-r from-violet-600 to-blue-500 py-3 rounded-2xl glow font-semibold">

              Consultation

            </button>

          </div>

        </div>

      )}

    </nav>
  );
}