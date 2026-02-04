"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image';

interface Props {
    src: string;
    width: number;
    height: number;
    index: number;
    name: string;
    percentage: number;
}

const SkillProgress = ({ src, width, height, index, name, percentage }: Props) => {
    const { ref, inView } = useInView({
        triggerOnce: true
    })

    const variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    }

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            variants={variants}
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col items-center justify-center gap-3 w-[150px] md:w-[200px]"
        >
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-[#030014] rounded-full p-2">
                    <Image
                        src={src}
                        width={width}
                        height={height}
                        alt={name}
                        className="object-contain"
                    />
                </div>
            </div>

            <div className="flex flex-col items-center w-full px-4">
                <span className="text-white text-sm font-medium mb-1">{name}</span>
                <div className="w-full bg-[#1c1c1c] rounded-full h-2.5 overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${percentage}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                        className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"
                    />
                </div>
                <span className="text-gray-400 text-xs mt-1">{percentage}%</span>
            </div>
        </motion.div>
    )
}

export default SkillProgress
