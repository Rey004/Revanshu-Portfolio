"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import BackgroundTexture from "@/components/BackgroundTexture";
import ProjectCard from "@/components/ProjectCard";
import { projects, categories } from "@/data/projects";

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(project => project.category.includes(activeFilter));

  return (
    <main className="relative min-h-screen bg-[#060606]">
      <BackgroundTexture />
      <Navbar />

      <section className="relative z-10 pt-32 pb-20 px-6 md:px-20">
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {categories.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border transition-all duration-300 active:scale-95 ${
                  isActive
                    ? "bg-[#d9d9d9] text-black border-[#d9d9d9] shadow-[0_0_15px_rgba(255,255,255,0.12)]"
                    : "bg-[#0d0d0d] border-[#2e2e2e] text-[#9a9a9a] hover:text-white hover:border-[#555] hover:bg-[#151515]"
                }`}
              >
                <span>{category}</span>
                {category === "Favourites" && (
                  <svg
                    className="w-3.5 h-3.5"
                    fill={isActive ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[#9a9a9a] text-lg">
              No projects found in this category.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
