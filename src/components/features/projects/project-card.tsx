import { Button } from "@/components/ui/button";
import { ExternalLinkIcon } from "@/components/common/icons";
import type { Project } from "@/components/features/projects/projects-data";



type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-text-muted)] hover:shadow-xl hover:shadow-black/10">
      {/* Thumbnail */}
      <div className="relative flex h-40 items-center justify-center overflow-hidden border-b border-[var(--color-border)] bg-gradient-to-br from-[var(--color-bg)] to-[var(--color-surface)]">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <span className="absolute right-3 top-3 rounded-md bg-white px-2 py-1 text-xs font-semibold uppercase tracking-wide text-black transition-transform duration-300 group-hover:-translate-y-0.5">
          {project.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-[var(--color-text-primary)] transition-colors duration-300 group-hover:text-red-400">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech, index) => (
            <span
              key={tech}
              style={{ transitionDelay: `${index * 40}ms` }}
              className="rounded-full border border-[var(--color-border)] px-2.5 py-1 text-xs text-[var(--color-text-secondary)] transition-colors duration-300 group-hover:border-red-500/40 group-hover:text-[var(--color-text-primary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <a href={project.demoUrl} target="_blank" rel="noreferrer">
            <Button variant="secondary" className="w-full gap-2 transition-transform duration-300 group-hover:scale-[1.02]">
              <ExternalLinkIcon className="h-4 w-4" />
              Demo
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}