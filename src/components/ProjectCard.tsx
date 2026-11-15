"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/content/profile";

const spring = { type: "spring", stiffness: 200, damping: 22 } as const;
// Low damping lets the preview swing on its string before settling.
const swing = { type: "spring", stiffness: 140, damping: 7 } as const;

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const active = open && Boolean(project.live);

  return (
    <article
      className="flex h-full flex-col"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && setOpen((value) => !value)}
    >
      <div className="relative h-80 perspective-[900px]">
        <motion.div
          className="absolute inset-0 flex origin-top flex-col rounded-2xl border border-line bg-linear-to-b from-line/50 to-transparent p-6"
          animate={active ? { rotateX: 72, opacity: 0.8 } : { rotateX: 0, opacity: 1 }}
          transition={spring}
        >
          <h3 className="text-xl font-semibold">{project.name}</h3>
          <p className="mt-3 text-sm text-pretty text-muted">{project.summary}</p>
          <p className="mt-auto font-mono text-xs text-muted">{project.stack.join(" · ")}</p>
        </motion.div>

        {project.live && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-x-3 top-0 flex origin-top flex-col items-center"
            initial={false}
            animate={active ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: -40, rotate: -10 }}
            transition={swing}
          >
            <span className="h-12 w-px bg-muted" />
            <div className="relative aspect-16/10 w-full overflow-hidden rounded-xl border border-line shadow-2xl">
              <Image
                src={`/projects/${project.slug}.jpg`}
                alt=""
                fill
                sizes="(min-width: 640px) 22rem, 85vw"
                className="object-cover object-top"
              />
            </div>
          </motion.div>
        )}
      </div>

      <div className="mt-4 flex gap-4 text-sm">
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className="hover:text-accent">
            Live ↗
          </a>
        )}
        {project.repo ? (
          <a href={project.repo} target="_blank" rel="noreferrer" className="hover:text-accent">
            Code ↗
          </a>
        ) : (
          <span className="text-muted">Private repo</span>
        )}
      </div>
    </article>
  );
}
