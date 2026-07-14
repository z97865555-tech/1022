"use client";

import Link from "next/link";
import { type ReactNode } from "react";

interface AnimatedLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}

export function AnimatedLink({
  href,
  children,
  className = "",
  external = false,
}: AnimatedLinkProps) {
  const underline = (
    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 ease-out group-hover:w-full" />
  );

  const classes = `group relative inline-block ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
        {underline}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {underline}
    </Link>
  );
}
