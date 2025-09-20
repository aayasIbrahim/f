"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex justify-center items-center px-6 bg-white overflow-hidden">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center relative py-16 md:py-24">
        
        {/* Left Content Div */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative top-0 md:top-[-50px] z-10 bg-gray-100 p-6 md:p-10 rounded-tr-[50px] shadow-xl w-full md:w-2/5 md:-mr-12"
        >
          <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-900 mt-6 tracking-wide">
            Building Dev Team, Quickly & Affordably
          </h2>
          <p className="text-gray-700 mb-6 text-base md:text-lg leading-relaxed">
            We specialize in helping you build a team of expert developers,
            testers, and leaders. Deliver long-term solutions or scale quickly
            to meet different needs.
          </p>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center px-6 py-3 rounded-lg shadow-lg bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white font-semibold transition-all duration-300"
          >
            <span>Build a Team</span>
            <ArrowRight size={18} strokeWidth={2} className="ml-2" />
          </motion.button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full md:w-3/5 mt-8 md:mt-0 relative"
        >
          <Image
            src="/bannar1.png"
            alt="Hero"
            width={990}
            height={721}
            className="rounded-xl object-cover "
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
