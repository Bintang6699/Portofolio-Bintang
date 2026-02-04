import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center py-20"
      id="projects"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
        My Projects
      </h1>

      <div className="h-full w-full flex flex-col md:flex-row gap-10 px-10">
        <ProjectCard
          src="/projek1.PNG"
          title="Dompu Paradise"
          description="Website Yang Mempromosikan Semua Wisata Dompu Dengan UI yang modern dan interaktif."
          link="https://dompu-paradise.vercel.app/"
        />

        <ProjectCard
          src="/projek2.png"
          title="Website Pesan Makanan Tanpa Antre"
          description="Inovasi website restoran agar pemesanan makanan bisa dilakukan langsung tanpa antre."
          link="https://google.com"
        />

        <ProjectCard
          src="/SpaceWebsite.png"
          title="Space Themed Portfolio"
          description="Website portofolio dengan tema luar angkasa dan UI futuristik."
          link="https://google.com"
        />
      </div>
    </div>
  );
};

export default Projects;
