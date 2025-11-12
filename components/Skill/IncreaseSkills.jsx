"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function IncreaseSkills() {
  return (
    <section className="bg-gradient-to-b from-[#000617] to-[#011c4f] text-white py-24 px-6 sm:px-10 lg:px-24 overflow-hidden relative">
      {/* === Decorative Circles (like background design) === */}
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 opacity-20">
        <div className="relative w-[600px] h-[600px] border border-green-500 rounded-full">
          <div className="absolute inset-20 border border-green-400 rounded-full" />
          <div className="absolute inset-52 bg-green-500 rounded-full w-10 h-10 left-[270px] top-[270px]" />
        </div>
      </div>

      <motion.div
        className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-end text-center lg:text-left"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* === Right Content === */}
        <div className="lg:w-1/2 flex flex-col items-center lg:items-start space-y-6">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
            Increase <br /> your productivity <br /> with tools
          </h2>

          <p className="text-gray-300 text-lg">
            Improve the way you work with tools by Google.
          </p>

          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            className="mt-4 inline-flex items-center gap-2 bg-transparent border border-white px-6 py-3 rounded-full text-white font-medium text-lg hover:bg-white hover:text-black transition-all duration-300"
          >
            Register Now
            <ChevronRight className="w-5 h-5" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
