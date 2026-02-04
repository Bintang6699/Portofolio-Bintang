"use client";

import React from "react";
import Image from "next/image";

interface Props {
  src: string;
  title: string;
  description: string;
  link: string;
}

const ProjectCard = ({ src, title, description, link }: Props) => {
  return (
    <div
      className="
        relative z-50
        flex flex-col
        bg-[#0a0515]
        border border-[#2A0E61]
        rounded-lg
        shadow-lg
        overflow-hidden
        pointer-events-auto
      "
    >
      {/* IMAGE */}
      <div className="relative w-full h-64 overflow-hidden">
        <Image
          src={src}
          alt={title}
          fill
          className="object-cover pointer-events-none select-none"
          draggable={false}
        />
      </div>

      {/* CONTENT */}
      <div className="p-6 flex flex-col gap-4 flex-grow">
        <h2 className="text-xl font-bold text-white">
          {title}
        </h2>

        <p className="text-gray-300 text-sm">
          {description}
        </p>

        {/* BUTTON */}
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="
            relative z-50
            mt-auto
            inline-block
            py-2 px-6
            bg-gradient-to-r from-purple-500 to-cyan-500
            text-white font-semibold
            rounded-lg
            cursor-pointer
            pointer-events-auto
            hover:opacity-90
          "
        >
          View Project
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
