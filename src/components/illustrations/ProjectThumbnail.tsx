import { type ReactNode } from "react";

interface ProjectThumbnailProps {
  type: string;
  className?: string;
}

export function ProjectThumbnail({ type, className }: ProjectThumbnailProps) {
  const icons: Record<string, ReactNode> = {
    leaf: (
      <svg viewBox="0 0 48 48" fill="none" className={className}>
        <path
          d="M24 40 C16 34, 10 26, 12 16 C14 8, 22 6, 28 10 C34 14, 36 24, 32 32 C28 38, 24 40, 24 40 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M24 40 C24 30, 24 20, 26 12"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    ),
    book: (
      <svg viewBox="0 0 48 48" fill="none" className={className}>
        <path
          d="M12 10 C12 10, 24 8, 36 12 L36 38 C24 34, 12 36, 12 36 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24 9 L24 35"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    ),
    cup: (
      <svg viewBox="0 0 48 48" fill="none" className={className}>
        <path
          d="M14 18 L14 34 C14 38, 18 40, 24 40 C30 40, 34 38, 34 34 L34 18"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M12 18 L36 18"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M36 22 C42 22, 44 26, 42 30 C40 34, 36 34, 34 32"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  };

  return icons[type] ?? icons.leaf;
}
