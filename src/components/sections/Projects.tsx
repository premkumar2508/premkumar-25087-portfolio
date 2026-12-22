"use client";

import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            index="03"
            eyebrow="Featured Projects"
            title="Systems engineered for"
            highlight="reliability & speed."
            description="Selected platforms showcasing event-driven telemetry ingestion, time-series modeling, secure session management, and automated regression pipelines."
          />
          <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500 dark:text-[#94A3B8]">
            02 Case Studies · Interactive
          </p>
        </div>

        <div className="mt-14 space-y-12">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
