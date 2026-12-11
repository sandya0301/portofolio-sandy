"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { profileData } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";
import { useTheme } from "@/components/ui/ThemeProvider";
import { cn } from "@/lib/utils";

const SECTION_IDS = ["about", "projects", "skills", "contact"] as const;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, mounted, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>(
    pathname.startsWith("/work") ? "projects" : ""
  );
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const computeActiveSection = useCallback(() => {
    if (!isHome) {
      setActiveSection(pathname.startsWith("/work") ? "projects" : "");
      return;
    }

    const activationLine = 148;
    const scrollBottom = window.innerHeight + window.scrollY;
    const docHeight = document.documentElement.scrollHeight;

    if (docHeight - scrollBottom <= 48 && window.scrollY > 200) {
      setActiveSection("contact");
      return;
    }

    let current = "";
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= activationLine) {
        current = id;
      }
    }

    setActiveSection(current);
  }, [isHome, pathname]);

  useEffect(() => {
    computeActiveSection();
    if (!isHome) return;

    let ticking = false;
    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        computeActiveSection();
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [computeActiveSection, isHome]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-surface/92 backdrop-blur-md">
      {/* Top Viewport Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2.5px] w-full origin-left bg-primary"
      />

      <div className="container-editorial flex h-[70px] items-center justify-between gap-4">
        {/* Wordmark Logo */}
        <Link
          href={isHome ? "#top" : "/"}
          aria-label="Sandya portfolio home"
          onClick={() => {
            setMobileOpen(false);
            if (isHome) setActiveSection("");
          }}
          className="inline-flex items-center gap-2.5 font-heading text-xl font-extrabold tracking-tight text-ink uppercase"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-blue-soft bg-blue-pale font-mono text-xs font-bold text-primary"
          >
            {profileData.initials}
          </span>
          <span>
            {profileData.wordmark}
            <span className="text-primary">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {profileData.navigation.map((item) => {
            const sectionId = item.href.replace("/#", "");
            const isActive = activeSection === sectionId;
            const resolvedHref = isHome ? `#${sectionId}` : item.href;

            return (
              <Link
                key={item.label}
                href={resolvedHref}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  if (isHome) setActiveSection(sectionId);
                }}
                className={cn(
                  "relative px-3.5 py-2 font-mono text-xs uppercase tracking-[0.12em] font-medium transition-colors duration-200 rounded-md",
                  isActive
                    ? "text-primary"
                    : "text-body hover:text-ink hover:bg-elevated/60"
                )}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    aria-hidden="true"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-primary"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Controls: Theme Toggle + CTA */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to Light mode"
                : "Switch to Dark mode"
            }
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-canvas px-3 font-mono text-[11px] uppercase tracking-wider text-ink tactile-surface"
          >
            {mounted && theme === "light" ? (
              <>
                <Moon aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                <span>Dark</span>
              </>
            ) : (
              <>
                <Sun aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                <span>Light</span>
              </>
            )}
          </button>

          <ButtonLink
            href={`mailto:${profileData.email}`}
            variant="primary"
            size="sm"
          >
            Let&apos;s Talk
          </ButtonLink>
        </div>

        {/* Mobile Right Controls: Theme Toggle + Menu */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to Light mode"
                : "Switch to Dark mode"
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-canvas text-ink hover:border-primary hover:text-primary transition-colors"
          >
            {mounted && theme === "light" ? (
              <Moon aria-hidden="true" className="h-4 w-4 text-primary" />
            ) : (
              <Sun aria-hidden="true" className="h-4 w-4 text-primary" />
            )}
          </button>

          <button
            type="button"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-canvas text-ink hover:border-primary hover:text-primary transition-colors"
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Controlled Animated Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-line bg-surface"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-editorial py-4 flex flex-col gap-1"
            >
              {profileData.navigation.map((item) => {
                const sectionId = item.href.replace("/#", "");
                const isActive = activeSection === sectionId;
                const resolvedHref = isHome ? `#${sectionId}` : item.href;

                return (
                  <Link
                    key={item.label}
                    href={resolvedHref}
                    onClick={() => {
                      setMobileOpen(false);
                      if (isHome) setActiveSection(sectionId);
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3.5 py-3 font-mono text-xs uppercase tracking-[0.12em] font-medium transition-colors duration-150",
                      isActive
                        ? "bg-blue-pale text-primary"
                        : "text-ink hover:bg-elevated"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                      />
                    )}
                  </Link>
                );
              })}

              <div className="pt-3 mt-1 border-t border-line">
                <ButtonLink
                  href={`mailto:${profileData.email}`}
                  variant="primary"
                  size="md"
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  Let&apos;s Talk
                </ButtonLink>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
