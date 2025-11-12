"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { IoIosArrowForward } from "react-icons/io";

export default function CourseLearningSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(5); // Show first 5

  const courseDetails = [
    // === Artificial Intelligence, Data & Automation ===
    {
      number: "01",
      title: "Artificial Intelligence & Machine Learning with Python",
      subtitle: "6 Months | Online / Offline | ₹35,000–₹45,000",
      desc: "Learn machine learning algorithms, data processing, and model deployment using Python for real-world AI solutions.",
      image: "/images/ai-ml-course.jpg",
      link: "/services",
    },
    {
      number: "02",
      title: "Data Science & Analytics with Python",
      subtitle: "6 Months | Online / Offline | ₹35,000–₹50,000",
      desc: "Master data analytics, visualization, and predictive modeling techniques using Python, NumPy, and Pandas.",
      image: "/images/data-science.jpg",
      link: "/services",
    },
    {
      number: "03",
      title: "Python for Development & Automation",
      subtitle: "4 Months | Online / Offline | ₹25,000–₹35,000",
      desc: "Gain hands-on experience in Python programming for software automation, scripting, and task optimization.",
      image: "/images/python-dev.jpg",
      link: "/services",
    },
    {
      number: "04",
      title: "Full Stack Web Development (MERN / MEAN)",
      subtitle: "6 Months | Online / Offline | ₹35,000–₹50,000",
      desc: "Build dynamic web apps using MongoDB, Express, React/Angular, and Node.js from front-end to back-end.",
      image: "/images/fullstack.jpg",
      link: "/services",
    },
    {
      number: "05",
      title: "Full Stack Java Development (Spring Boot + React / Angular)",
      subtitle: "6 Months | Online / Offline | ₹35,000–₹50,000",
      desc: "Develop scalable enterprise-level web applications using Java, Spring Boot, and modern JavaScript frameworks.",
      image: "/images/java-dev.jpg",
      link: "/services",
    },
    {
      number: "06",
      title: "Full Stack Python Development (Django / Flask + React)",
      subtitle: "6 Months | Online / Offline | ₹35,000–₹50,000",
      desc: "Create full-stack Python-based web applications combining Django or Flask with modern front-end frameworks.",
      image: "/images/python-fullstack.jpg",
      link: "/services",
    },
    {
      number: "07",
      title: "Frontend Development (HTML, CSS, JavaScript, React)",
      subtitle: "3–4 Months | Online / Offline | ₹25,000–₹30,000",
      desc: "Learn to build beautiful, responsive, and interactive user interfaces using modern front-end technologies.",
      image: "/images/frontend.jpg",
      link: "/services",
    },
    {
      number: "08",
      title: "Backend Development (Node.js, Express, MongoDB, MySQL)",
      subtitle: "3–4 Months | Online / Offline | ₹25,000–₹30,000",
      desc: "Understand server-side logic, APIs, and databases to develop powerful backend systems.",
      image: "/images/backend.jpg",
      link: "/services",
    },
    {
      number: "09",
      title: "Flutter App Development",
      subtitle: "5 Months | Online / Offline | ₹30,000–₹45,000",
      desc: "Build cross-platform mobile apps with Flutter and Dart for Android and iOS devices.",
      image: "/images/flutter.jpg",
      link: "/services",
    },
    {
      number: "10",
      title: "React Native App Development",
      subtitle: "5 Months | Online / Offline | ₹30,000–₹45,000",
      desc: "Create native mobile apps using React Native, combining JavaScript and native components.",
      image: "/images/react-native.jpg",
      link: "/services",
    },
    {
      number: "11",
      title: "Swift App Development (iOS)",
      subtitle: "5 Months | Online / Offline | ₹35,000–₹50,000",
      desc: "Learn iOS app development using Swift and Xcode for Apple devices.",
      image: "/images/swift.jpg",
      link: "/services",
    },
    {
      number: "12",
      title: "Kotlin App Development (Android)",
      subtitle: "5 Months | Online / Offline | ₹35,000–₹50,000",
      desc: "Develop Android applications using Kotlin and Android Studio with hands-on real projects.",
      image: "/images/kotlin.jpg",
      link: "/services",
    },
    {
      number: "13",
      title: "DevOps Engineer Program",
      subtitle: "6 Months | Online / Offline | ₹40,000–₹55,000",
      desc: "Master DevOps practices, CI/CD pipelines, automation tools, and infrastructure management.",
      image: "/images/devops.jpg",
      link: "/services",
    },
    {
      number: "14",
      title: "Cloud Computing Fundamentals",
      subtitle: "3 Months | Online / Offline | ₹25,000–₹30,000",
      desc: "Get started with cloud platforms, virtualization, and cloud-based architecture.",
      image: "/images/cloud.jpg",
      link: "/services",
    },
    {
      number: "15",
      title: "Docker, Kubernetes & CI/CD Tools",
      subtitle: "3–4 Months | Online / Offline | ₹30,000–₹35,000",
      desc: "Learn containerization, orchestration, and continuous integration workflows.",
      image: "/images/docker.jpg",
      link: "/services",
    },
    {
      number: "16",
      title: "Manual & Automation Testing",
      subtitle: "4 Months | Online / Offline | ₹25,000–₹30,000",
      desc: "Understand the fundamentals of software testing, automation tools, and QA practices.",
      image: "/images/testing.jpg",
      link: "/services",
    },
    {
      number: "17",
      title: "Selenium & API Testing (Advanced QA)",
      subtitle: "4 Months | Online / Offline | ₹30,000–₹35,000",
      desc: "Advance your testing skills with Selenium WebDriver, REST API testing, and frameworks.",
      image: "/images/selenium.jpg",
      link: "/services",
    },
    {
      number: "18",
      title: "UI/UX Design Fundamentals (Figma & Adobe XD)",
      subtitle: "3 Months | Online / Offline | ₹20,000–₹25,000",
      desc: "Learn user experience design, prototyping, and interface design using Figma and Adobe XD.",
      image: "/images/uiux.jpg",
      link: "/services",
    },
    {
      number: "19",
      title: "Graphic Design (Photoshop, Illustrator, Canva Pro)",
      subtitle: "3 Months | Online / Offline | ₹15,000–₹20,000",
      desc: "Develop graphic design skills and create professional visual content using top design tools.",
      image: "/images/graphic.jpg",
      link: "/services",
    },
    {
      number: "20",
      title: "Real-Time Project Internship (Web/App/AI)",
      subtitle: "1–2 Months | Offline / Hybrid | ₹10,000–₹15,000",
      desc: "Work on real industry projects with mentorship to gain hands-on experience.",
      image: "/images/internship.jpg",
      link: "/services",
    },
    {
      number: "21",
      title: "Corporate Upskilling (Custom Modules)",
      subtitle: "Flexible | Corporate Mode | As per Requirement",
      desc: "Tailored corporate training programs designed to enhance workforce technical capabilities.",
      image: "/images/corporate.jpg",
      link: "/services",
    },
  ];

  // Filter courses first
  const filteredCourses = courseDetails.filter((course) =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Slice AFTER filtering
  const visibleCourses = filteredCourses.slice(0, visibleCount);

  return (
    <section className="bg-gradient-to-b from-[#000617] to-[#011c4f] text-white py-20 px-6 sm:px-10 lg:px-24">
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* === Header === */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-12 gap-4">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-center sm:text-left">
            Available Courses & Programs
          </h2>

          <input
            type="text"
            placeholder="Search for a course..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setVisibleCount(5); // Reset count when searching
            }}
            className="w-full sm:w-72 px-4 py-2 rounded-lg border border-gray-600 bg-[#0a173a] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        {/* === Courses === */}
        <div className="space-y-10">
          {visibleCourses.map((item, index) => (
            <div
              key={index}
              className="flex flex-col lg:flex-row items-center justify-between border-b border-gray-700 pb-8 gap-6"
            >
              {/* Left */}
              <div className="lg:w-2/3">
                <div className="flex items-start gap-4">
                  <p className="text-yellow-400 font-semibold text-xl sm:text-2xl">
                    {item.number}
                  </p>
                  <div>
                    <Link
                      href={item.link}
                      className="group flex items-center gap-2 text-lg sm:text-xl font-semibold text-white hover:text-yellow-400 transition"
                    >
                      {item.title}
                      <IoIosArrowForward className="transition-transform group-hover:translate-x-1 group-hover:text-yellow-400" />
                    </Link>
                    <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                    <p className="text-gray-300 text-sm mt-3">{item.subtitle}</p>

                    <Link href="/courseform">
                      <button className="mt-4 px-6 py-2 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition">
                        Enroll Now
                      </button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="lg:w-1/3">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={250}
                  className="rounded-xl shadow-lg object-cover w-full h-56"
                />
              </div>
            </div>
          ))}

          {/* No Results */}
          {filteredCourses.length === 0 && (
            <p className="text-center text-gray-400 mt-8">
              No courses found matching your search.
            </p>
          )}
        </div>

        {/* === See More Button === */}
        {visibleCount < filteredCourses.length && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount((prev) => prev + 5)}
              className="px-8 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-600 transition"
            >
              See More
            </button>
          </div>
        )}
      </motion.div>
    </section>
  );
}
