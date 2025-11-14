"use client";

import { useState,useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Featured() {
  const slides = [
    {
      id: 1,
      image: "/m2.jpg",
      tag: "Featured",
      title: "Google Prompting Essentials",
      desc: "Design prompts that make AI work for you in 5 easy steps. Google Prompting Essentials is taught by Google experts, and requires zero experience with AI. Learn how to write effective prompts to get help with content generation, data analysis, and more.",
      link: "#",
    },
    {
      id: 2,
      image: "/m2.jpg",
      tag: "Featured",
      title: "Mastering React Framework",
      desc: "Learn to build responsive, high-performance web applications using React. Master state management, hooks, and modern front-end architecture.",
      link: "#",
    },
    {
      id: 3,
      image: "/m2.jpg",
      tag: "Featured",
      title: "AI for Everyone",
      desc: "Understand how Artificial Intelligence works and how to apply it in business and everyday life — no coding skills required.",
      link: "#",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  
   // ✅ Auto Slide Right → Left
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1); // right → left
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);




  const handleNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Animation variants (for both image and text)
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
      position: "absolute",
    }),
    center: {
      x: 0,
      opacity: 1,
      position: "relative",
    },
    exit: (dir) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
      position: "absolute",
    }),
  };

  return (
    <section className="bg-white text-black py-20 px-6 sm:px-10 lg:px-24 overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        {/* === Slide Container === */}
        <div className="relative flex flex-col lg:flex-row items-center gap-10 min-h-[450px]">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={slides[current].id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.7, ease: "easeInOut" }}
              className="flex flex-col lg:flex-row items-center gap-10 w-full"
            >
              {/* === Left Image === */}
              <div className="lg:w-1/2 w-full flex justify-center">
                <Image
                  src={slides[current].image}
                  alt={slides[current].title}
                  width={600}
                  height={400}
                  className="rounded-xl shadow-lg w-full object-cover"
                />
              </div>

              {/* === Right Text === */}
              <div className="lg:w-1/2 space-y-4">
                <p className="text-blue-400 font-medium tracking-wide">
                  {slides[current].tag}
                </p>

                <h2 className="text-4xl font-semibold leading-tight">
                  {slides[current].title}
                </h2>

                <p className="text-gray-600 leading-relaxed text-base">
                  {slides[current].desc}
                </p>

                <a
                  href={slides[current].link}
                  className="text-blue-400 font-semibold underline underline-offset-2 hover:text-yellow-300 transition"
                >
                  Learn more
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* === Navigation Controls === */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={handlePrev}
            className="p-2 rounded-full border border-gray-500 hover:bg-[#0056d2] transition"
          >
            <ChevronLeft size={22} />
          </button>

          <p className="text-gray-300 font-medium">
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </p>

          <button
            onClick={handleNext}
            className="p-2 rounded-full border border-gray-500 hover:bg-[#0056d2] transition"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
