"use client";

import { ArrowUp, RotateCcw } from "lucide-react";
import { profileData } from "@/data/profile";

interface FooterProps {
  backToTopHref?: string;
}

export function Footer({ backToTopHref = "#top" }: FooterProps) {
  const handleReplayIntro = () => {
    window.dispatchEvent(new Event("sandya:replay-intro"));
  };

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-editorial py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-heading text-sm font-bold text-ink">
            Designed &amp; built by Sandya.
          </p>
          <p className="font-mono text-xs text-muted">
            &copy; 2026 {profileData.fullName}.
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-wider text-body"
        >
          <a
            href={profileData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profileData.email}`}
            className="hover:text-primary transition-colors duration-200"
          >
            Email
          </a>
          <button
            type="button"
            onClick={handleReplayIntro}
            className="inline-flex items-center gap-1.5 hover:text-primary transition-colors duration-200"
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Replay Intro</span>
          </button>
          <a
            href={backToTopHref}
            className="inline-flex items-center gap-1.5 text-ink hover:text-primary transition-colors duration-200"
          >
            <span>Back to top</span>
            <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
