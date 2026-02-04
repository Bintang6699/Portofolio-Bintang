import {
  Backend_skill,
  Design_Skills,
  Frontend_skill,
  Full_stack,
  Skill_data,
  Video_Editing_Skills,
} from "@/constants";
import React from "react";
import SkillDataProvider from "../sub/SkillDataProvider";
import SkillText from "../sub/SkillText";
import SkillProgress from "../sub/SkillProgress";

const Skills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden pb-80 py-20"
      style={{ transform: "scale(0.9" }}
    >
      <SkillText />

      {/* Logic for existing skills */}
      <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center">
        {Skill_data.map((image, index) => (
          <SkillDataProvider
            key={index}
            src={image.Image}
            width={image.width}
            height={image.height}
            index={index}
          />
        ))}
      </div>

      <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center">
        {Frontend_skill.map((image, index) => (
          <SkillDataProvider
            key={index}
            src={image.Image}
            width={image.width}
            height={image.height}
            index={index}
          />
        ))}
      </div>
      <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center">
        {Backend_skill.map((image, index) => (
          <SkillDataProvider
            key={index}
            src={image.Image}
            width={image.width}
            height={image.height}
            index={index}
          />
        ))}
      </div>
      <div className="flex flex-row justify-around flex-wrap mt-4 gap-5 items-center">
        {Full_stack.map((image, index) => (
          <SkillDataProvider
            key={index}
            src={image.Image}
            width={image.width}
            height={image.height}
            index={index}
          />
        ))}
      </div>

      {/* Design Tools Section */}
      <div className="flex flex-col items-center mt-20 gap-10">
        <h2 className="text-3xl font-bold text-white mb-2">Design Tools</h2>
        <div className="flex flex-row justify-around flex-wrap gap-10 items-center">
          {Design_Skills.map((skill, index) => (
            <SkillProgress
              key={index}
              src={skill.Image}
              width={skill.width}
              height={skill.height}
              index={index}
              name={skill.skill_name}
              percentage={skill.percentage}
            />
          ))}
        </div>
      </div>

      {/* Video Editing Tools Section */}
      <div className="flex flex-col items-center mt-20 gap-10">
        <h2 className="text-3xl font-bold text-white mb-2">Video Editing Tools</h2>
        <div className="flex flex-row justify-around flex-wrap gap-10 items-center">
          {Video_Editing_Skills.map((skill, index) => (
            <SkillProgress
              key={index}
              src={skill.Image}
              width={skill.width}
              height={skill.height}
              index={index}
              name={skill.skill_name}
              percentage={skill.percentage}
            />
          ))}
        </div>
      </div>

      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
            src="/cards-video.webm"
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;
