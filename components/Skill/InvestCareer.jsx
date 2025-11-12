"use client";

import { motion } from "framer-motion";
import { Target, BadgeCheck, Star } from "lucide-react"; // nice outlined icons

export default function InvestCareer() {
  const features = [
    {
      icon: <Target className="w-8 h-8 text-yellow-400" />,
      title: "Explore new skills",
      desc: "Access 10,000+ courses in AI, business, technology, and more.",
    },
    {
      icon: <BadgeCheck className="w-8 h-8 text-yellow-400" />,
      title: "Earn valuable credentials",
      desc: "Get certificates for every course you finish and boost your chances of getting hired — all at no additional cost.",
    },
    {
      icon: <Star className="w-8 h-8 text-yellow-400" />,
      title: "Learn from the best",
      desc: "Take your skills to the next level with expert-led courses and AI-powered guidance.",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#000617] to-[#011c4f] text-white py-20 px-6 sm:px-10 lg:px-24">
      <motion.div
        className="max-w-6xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* === Heading === */}
        <motion.h2
          className="text-3xl sm:text-4xl font-semibold mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Invest in your career
        </motion.h2>

        {/* === 3 Feature Cards === */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-left">
          {features.map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-start bg-[#0a173a]/40 border border-gray-700 p-6 rounded-2xl hover:bg-[#0f245d]/60 transition-all duration-300 shadow-md"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.7 }}
            >
              <div className="mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-yellow-300 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
