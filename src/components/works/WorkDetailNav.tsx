import { AnimatedLink } from "@/components/AnimatedLink";
import { type Work } from "@/lib/works";

interface WorkDetailNavProps {
  prev: Work | null;
  next: Work | null;
}

export function WorkDetailNav({ prev, next }: WorkDetailNavProps) {
  return (
    <nav className="mt-20 flex items-center justify-between border-t border-charcoal/10 pt-10">
      <div className="flex-1">
        {prev ? (
          <AnimatedLink
            href={`/works/${prev.slug}`}
            className="group flex flex-col gap-1 font-sans text-sm text-charcoal-light transition-colors duration-300 hover:text-charcoal"
          >
            <span className="text-xs tracking-wide text-charcoal-muted">
              上一个
            </span>
            <span className="font-serif text-lg transition-transform duration-300 group-hover:translate-x-1 md:text-xl">
              {prev.title}
            </span>
          </AnimatedLink>
        ) : (
          <AnimatedLink
            href="/#works"
            className="font-sans text-sm text-charcoal-muted"
          >
            ← 返回列表
          </AnimatedLink>
        )}
      </div>

      <AnimatedLink
        href="/#works"
        className="hidden font-sans text-sm text-charcoal-muted md:block"
      >
        全部作品
      </AnimatedLink>

      <div className="flex-1 text-right">
        {next && (
          <AnimatedLink
            href={`/works/${next.slug}`}
            className="group flex flex-col items-end gap-1 font-sans text-sm text-charcoal-light transition-colors duration-300 hover:text-charcoal"
          >
            <span className="text-xs tracking-wide text-charcoal-muted">
              下一个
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
