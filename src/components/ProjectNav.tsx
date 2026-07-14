import { AnimatedLink } from "@/components/AnimatedLink";
import { type Project } from "@/lib/projects";

interface ProjectNavProps {
  prev: Project | null;
  next: Project | null;
}

export function ProjectNav({ prev, next }: ProjectNavProps) {
  return (
    <nav className="mt-24 flex items-center justify-between border-t border-charcoal/10 pt-10">
      <div className="flex-1">
        {prev && (
          <AnimatedLink
            href={`/work/${prev.slug}`}
            className="group flex flex-col gap-1 font-sans text-sm text-charcoal-light transition-colors duration-300 hover:text-charcoal"
          >
            <span className="text-xs tracking-wide text-charcoal-muted">
              Previous
            </span>
            <span className="font-serif text-lg transition-transform duration-300 group-hover:translate-x-1 md:text-xl">
              {prev.title}
            </span>
          </AnimatedLink>
        )}
      </div>

      <div className="flex-1 text-right">
        {next && (
          <AnimatedLink
            href={`/work/${next.slug}`}
            className="group flex flex-col items-end gap-1 font-sans text-sm text-charcoal-light transition-colors duration-300 hover:text-charcoal"
          >
            <span className="text-xs tracking-wide text-charcoal-muted">
              Next
            </span>
            <span className="font-serif text-lg transition-transform duration-300 group-hover:-translate-x-1 md:text-xl">
              {next.title}
            </span>
          </AnimatedLink>
        )}
      </div>
    </nav>
  );
}
