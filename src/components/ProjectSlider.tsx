"use client";

import { useRef } from "react";
import { projects } from "@/content/profile";
import { ProjectCard } from "./ProjectCard";

export function ProjectSlider() {
  const track = useRef<HTMLUListElement>(null);

  function slide(direction: 1 | -1) {
    const el = track.current;
    el?.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">Hover or tap a card to preview the live site.</p>
        <div className="flex gap-2">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => slide(direction)}
              aria-label={direction === 1 ? "Next projects" : "Previous projects"}
              className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-fg"
            >
              {direction === 1 ? "→" : "←"}
            </button>
          ))}
        </div>
      </div>
      <ul
        ref={track}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 [scrollbar-width:none] gap-6 overflow-x-auto px-6 pb-4"
      >
        {projects.map((project) => (
          <li key={project.slug} className="w-[85%] shrink-0 snap-start sm:w-[22rem]">
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
