"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { slideInFromLeft, slideInFromRight, slideInFromTop } from "@/utils/motion";

const AboutMe = () => {
    return (
        <section
            id="about-me"
            className="flex flex-col items-center justify-center gap-10 px-10 py-20 z-[20] w-full h-full"
        >
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col md:flex-row items-center justify-between w-full max-w-[1200px] gap-12"
            >
                {/* Text content */}
                <motion.div
                    variants={slideInFromLeft(0.5)}
                    className="flex flex-col gap-6 justify-center text-start w-full md:w-1/2"
                >
                    <motion.div
                        variants={slideInFromTop}
                        className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]"
                    >
                        <h1 className="Welcome-text text-[13px]">About Me</h1>
                    </motion.div>

                    <h2 className="text-[40px] font-semibold text-white">
                        Faisal Ahmad <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Bintang</span>
                    </h2>

                    <p className=" text-gray-400 my-5 max-w-[600px]">
                       Halo! Saya adalah seorang Full Stack Developer yang bersemangat, dengan minat mendalam dalam membangun aplikasi web yang modern, interaktif, dan berperforma tinggi. Selain pengembangan web, saya juga memiliki ketertarikan pada desain grafis dan editing video, yang membantu saya menciptakan pengalaman digital yang tidak hanya fungsional, tetapi juga menarik secara visual. Perjalanan saya di dunia teknologi didorong oleh rasa ingin tahu serta keinginan untuk menghadirkan karya digital yang berdampak.
                    </p>

                    <p className="text-gray-400 max-w-[600px]">
                    Saya mengkhususkan diri dalam React dan Next.js, serta framework CSS modern seperti Tailwind. Selain pengembangan web, saya juga berpengalaman dalam desain grafis dan editing video menggunakan CapCut, Adobe After Effects, Affinity, dan Canva. Saya senang mengeksplorasi teknologi baru dan terus mendorong batasan dari apa yang bisa diwujudkan di dunia web dan visual digital.
                    </p>
                </motion.div>

                {/* Image content */}
                <motion.div
                    variants={slideInFromRight(0.8)}
                    className="w-full md:w-1/2 flex justify-center items-center"
                >
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative bg-[#030014] rounded-lg p-1">
                            <Image
                                src="/gambarBintang1.jpg"
                                alt="Profile photo"
                                width={500}
                                height={500}
                                className="rounded-lg object-cover grayscale-[20%] hover:grayscale-0 transition duration-500"
                            />
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default AboutMe;
