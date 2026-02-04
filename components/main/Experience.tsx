"use client";

import React from "react";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils/motion";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      company: "Percetakan Ilick.com",
      position: "Full-time Employee",
      duration: "1 Tahun",
      description: "Bekerja di percetakan dengan tanggung jawab penuh dalam operasional dan desain percetakan.",
      icon: "🏢",
    },
    {
      id: 2,
      company: "Percetakan Inti Grafika",
      position: "Magang (PKL)",
      duration: "2 Bulan",
      description: "Pengalaman magang praktik kerja lapangan di bidang percetakan dan desain grafis.",
      icon: "📋",
    },
    {
      id: 3,
      company: "HMPS Kampus",
      position: "Anggota - Desain Grafis",
      duration: "Ongoing",
      description: "Menjadi anggota aktif di Himpunan Mahasiswa Program Studi dengan fokus pada desain grafis.",
      icon: "🎓",
    },
  ];

  return (
    <section
      id="experience"
      className="flex flex-col items-center justify-center py-20 z-[20] w-full"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col items-center justify-center w-full gap-12 px-10"
      >
        {/* Title */}
        <motion.h1
          variants={slideInFromTop}
          className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500"
        >
          My Experience
        </motion.h1>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-[1200px]">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={slideInFromLeft(0.2 * (index + 1))}
              className="border border-[#7042f88b] rounded-lg p-6 bg-[#0a0515] opacity-[0.9] hover:bg-[#150a2e] transition duration-300"
            >
              {/* Icon and Company */}
              <div className="flex items-start gap-4 mb-4">
                <div className="text-[40px]">{exp.icon}</div>
                <div className="flex-1">
                  <h3 className="text-[18px] font-semibold text-white">
                    {exp.company}
                  </h3>
                  <p className="text-purple-400 text-[14px] font-medium">
                    {exp.position}
                  </p>
                </div>
              </div>

              {/* Duration */}
              <div className="mb-4">
                <span className="inline-block bg-[#7042f88b] text-cyan-300 px-3 py-1 rounded-full text-[12px] font-semibold">
                  {exp.duration}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-[14px] leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Timeline Alternative View */}
        <motion.div
          variants={slideInFromRight(0.5)}
          className="w-full max-w-[800px] mt-12"
        >
          <div className="relative">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="flex gap-8 mb-8 relative">
                {/* Timeline dot and line */}
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full border-4 border-[#0a0515]"></div>
                  {index !== experiences.length - 1 && (
                    <div className="w-1 h-16 bg-gradient-to-b from-purple-500 to-transparent mt-2"></div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <div className="border border-[#7042f88b]/50 rounded-lg p-4 bg-[#0a0515]/50">
                    <p className="text-gray-400 text-[12px] font-semibold mb-1">
                      {exp.duration}
                    </p>
                    <h4 className="text-[16px] font-semibold text-white mb-1">
                      {exp.company}
                    </h4>
                    <p className="text-cyan-400 text-[14px] mb-2">
                      {exp.position}
                    </p>
                    <p className="text-gray-400 text-[13px]">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Experience;
