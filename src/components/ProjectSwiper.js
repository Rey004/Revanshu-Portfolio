"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";

export default function ProjectSwiper() {
  const [items, setItems] = useState(() => projects.slice(0, 5));
  const scrollRef = useRef(null);

  useEffect(() => {
    const shuffled = [...projects].sort(() => Math.random() - 0.5).slice(0, 5);
    setItems(shuffled);
  }, []);

  const scrollByCard = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir * 280,
      behavior: "smooth",
    });
  };

  return (
    <div className="space-y-3">
      {/* Header + Controls */}
      <div className="flex items-center justify-between px-1">
        <span className="text-[11px] font-mono uppercase tracking-widest text-[#777]">
          Featured &amp; Random Builds
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous project"
            className="w-7 h-7 rounded-lg bg-[#121212] hover:bg-[#1e1e1e] border border-[#2b2b2b] text-[#aaa] hover:text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next project"
            className="w-7 h-7 rounded-lg bg-[#121212] hover:bg-[#1e1e1e] border border-[#2b2b2b] text-[#aaa] hover:text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Horizontal Card Swiper */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-none"
        style={{ scrollbarWidth: "none" }}
      >
        {items.map((project) => (
          <Link
            key={project.id}
            href={`/work/${project.id}`}
            className="group snap-start shrink-0 w-[260px] rounded-xl border border-[#2a2a2a] hover:border-[#555] bg-[#0d0d0d] overflow-hidden transition-all duration-300"
          >
            <div className="relative aspect-16/10 overflow-hidden bg-[#141414]">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="260px"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
            </div>
            <div className="p-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#ececec] group-hover:text-white truncate">
                  {project.title}
                </h3>
                <svg
                  className="w-3.5 h-3.5 text-[#666] group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <p className="text-[11px] text-[#888] line-clamp-1 mt-0.5">
                {project.subtitle}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Show More CTA */}
      <div className="pt-1">
        <Link
          href="/work"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#111] hover:bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#4d4d4d] text-xs font-semibold text-[#d3d3d3] hover:text-white transition-all"
        >
          <span>Show More Projects</span>
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
