"use client";

import React from "react";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils/motion";

const Location = () => {
  return (
    <section
      id="location"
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
          My Location
        </motion.h1>

        {/* Location Content */}
        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col items-center justify-center max-w-[700px] gap-8"
        >
          {/* Location Card */}
          <div className="border border-[#7042f88b] rounded-lg p-8 bg-[#0a0515] opacity-[0.9] w-full">
            <div className="flex flex-col gap-6 items-center md:items-start">
              {/* Badge */}
              <div className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b]">
                <h3 className="Welcome-text text-[13px]">Location</h3>
              </div>

              {/* Location Details */}
              <div className="flex flex-col gap-4 w-full">
                <div>
                  <h2 className="text-[24px] font-semibold text-white mb-2">
                    NTB - Dompu
                  </h2>
                  <p className="text-gray-300 text-[16px]">Karijawa</p>
                </div>

                <div className="border-l-2 border-purple-500 pl-4">
                  <p className="text-gray-400 text-[14px] leading-relaxed">
                    Based in the beautiful island region of Nusa Tenggara Barat (NTB), 
                    specifically in Dompu, Karijawa. A place where nature meets innovation, 
                    and where I develop solutions that connect technology with local communities.
                  </p>
                </div>

                {/* Location Info Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                  <div className="flex flex-col gap-2 p-4 bg-[#1a0f2e] rounded-lg border border-[#7042f88b]/50">
                    <p className="text-gray-400 text-[12px]">Province</p>
                    <p className="text-white font-semibold text-[14px]">NTB</p>
                  </div>
                  <div className="flex flex-col gap-2 p-4 bg-[#1a0f2e] rounded-lg border border-[#7042f88b]/50">
                    <p className="text-gray-400 text-[12px]">Regency</p>
                    <p className="text-white font-semibold text-[14px]">Dompu</p>
                  </div>
                  <div className="flex flex-col gap-2 p-4 bg-[#1a0f2e] rounded-lg border border-[#7042f88b]/50">
                    <p className="text-gray-400 text-[12px]">Area</p>
                    <p className="text-white font-semibold text-[14px]">Karijawa</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Location;
