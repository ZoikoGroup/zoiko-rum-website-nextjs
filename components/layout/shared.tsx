import type { ReactElement } from "react";
import clsx from "clsx";

export const figmaSocialIcons: Record<string, ReactElement> = {
  // Share2 / Network Node icon from Figma screenshot
  linkedin: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-gray-200"
      aria-hidden
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  ),
  // Chat / Message bubble icon from Figma screenshot
  x: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-gray-200"
      aria-hidden
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <line x1="9" y1="10" x2="15" y2="10" />
    </svg>
  ),
  // Play Circle icon from Figma screenshot
  youtube: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-gray-200"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
    </svg>
  ),
  // Image / Picture Frame icon from Figma screenshot
  instagram: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-gray-200"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21"/>
    </svg>
  ),
  // Users silhouette icon from Figma screenshot
  facebook: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-gray-200"
      aria-hidden
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
};

export function SocialPillGrid({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        "w-full sm:w-[477px] rounded-2xl border border-gray-200/10 bg-transparent p-5 sm:p-[21px] backdrop-blur-sm",
        className
      )}
    >
      {/* Desktop View: EXACT 2 lines matching Figma screenshot */}
      <div className="hidden sm:flex flex-col gap-2.5">
        {/* Row 1: LinkedIn, X, YouTube */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="w-32 h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-2.5 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.linkedin}
            <span>LinkedIn</span>
          </a>

          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            className="w-16 h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-2 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.x}
            <span>X</span>
          </a>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            className="w-28 h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-2.5 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.youtube}
            <span>YouTube</span>
          </a>
        </div>

        {/* Row 2: Instagram, Facebook */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="w-32 h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-2.5 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.instagram}
            <span>Instagram</span>
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="w-32 h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-2.5 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.facebook}
            <span>Facebook</span>
          </a>
        </div>
      </div>

      {/* Mobile View: EXACT THREE LINES */}
      <div className="flex sm:hidden flex-col gap-2.5 w-full">
        {/* Line 1: LinkedIn + X */}
        <div className="flex items-center gap-2 w-full">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="flex-1 h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-2 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.linkedin}
            <span>LinkedIn</span>
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            className="w-16 h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-1.5 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.x}
            <span>X</span>
          </a>
        </div>

        {/* Line 2: YouTube */}
        <div className="flex items-center gap-2 w-full">
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noreferrer"
            className="w-full h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-2 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.youtube}
            <span>YouTube</span>
          </a>
        </div>

        {/* Line 3: Instagram + Facebook */}
        <div className="flex items-center gap-2 w-full">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="flex-1 h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-2 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.instagram}
            <span>Instagram</span>
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="flex-1 h-11 rounded-[999px] border border-gray-200/20 inline-flex items-center justify-center gap-2 text-gray-200 text-sm font-semibold transition-all duration-200 hover:border-gray-200/40 hover:bg-white/5"
          >
            {figmaSocialIcons.facebook}
            <span>Facebook</span>
          </a>
        </div>
      </div>
    </div>
  );
}
