import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import { SearchIcon } from "@/components/common/icons";
import { ProjectCard } from "@/components/features/projects/project-card";
import { projects, projectCategories } from "@/components/features/projects/projects-data";
import type { ProjectCategory } from "@/components/features/projects/projects-data";

type CategoryFilter = "All" | ProjectCategory;

export function ProjectsSection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="animate-in fade-in slide-in-from-bottom-4 text-2xl font-extrabold tracking-tight text-[var(--color-text-primary)] duration-700">
          All Projects
        </h1>

        {/* Search */}
        <div className="relative mx-auto mt-8 max-w-md animate-in fade-in slide-in-from-bottom-4 duration-700 [animation-delay:100ms]">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] transition-colors focus:outline-none focus:border-[var(--color-text-secondary)]"
          />
        </div>

        {/* Category filters */}
        <div className="mt-6 flex animate-in fade-in slide-in-from-bottom-4 flex-wrap justify-center gap-3 duration-700 [animation-delay:200ms]">
          {projectCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-300",
                category === item
                  ? "border-[var(--color-text-primary)] bg-[var(--color-text-primary)] text-[var(--color-bg)] scale-105"
                  : "border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:scale-105"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredProjects.length > 0 ? (
          <div
            key={`${category}-${query}`}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${Math.min(index, 8) * 60}ms`, animationFillMode: "backwards" }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        ) : (
          <p className="animate-in fade-in mt-16 text-center text-sm text-[var(--color-text-muted)] duration-500">
            No projects match your search.
          </p>
        )}
      </div>
    </section>
  );
}