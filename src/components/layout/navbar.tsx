"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import {
  type MouseEvent as ReactMouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { navigationItems, CV_ASSET_PATH } from "@/data/navigation";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";

const motionEase = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCvStatus, setShowCvStatus] = useState(false);
  const reduceMotion = useReducedMotion();
  const { language, setLanguage } = useLanguage();
  const copy = getTranslations(language);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const menuWasOpen = useRef(false);

  useEffect(() => {
    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) setActiveId(visibleSection.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen && menuWasOpen.current) {
      menuButtonRef.current?.focus({ preventScroll: true });
      menuWasOpen.current = false;
    }

    if (isMenuOpen) {
      menuWasOpen.current = true;
      firstMenuLinkRef.current?.focus({ preventScroll: true });
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  const handleNavigation = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    const target = document.getElementById(id);

    if (!target) {
      event.preventDefault();
      setIsMenuOpen(false);
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
    setActiveId(id);
    setIsMenuOpen(false);
  };

  const handleCvClick = () => {
    // The real CV is intentionally not fabricated. This keeps the action
    // ready for the asset without creating a broken download URL.
    setShowCvStatus(true);
  };

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6 lg:px-8"
    >
      <motion.nav
         aria-label={copy.nav.primary}
        className="glass-nav relative mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-full px-3 py-2 sm:gap-5 sm:px-5 sm:py-2.5"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.45, ease: motionEase }}
      >
        <a
          href="#home"
          onClick={(event) => handleNavigation(event, "home")}
          className="group inline-flex min-h-10 shrink-0 items-center rounded-full px-2 text-lg font-bold tracking-[-0.04em] text-foreground focus-visible:outline-none sm:text-xl"
           aria-label="Tika home"
        >
           Tika<span className="text-primary transition-colors group-hover:text-accent-end">.</span>
        </a>

        <ul
          className="hidden items-center gap-0.5 md:flex"
          role="menubar"
           aria-label={copy.nav.sections}
        >
          {navigationItems.map((item) => {
            const isActive = activeId === item.id;

            return (
              <li key={item.id} role="none">
                <a
                  href={`#${item.id}`}
                  role="menuitem"
                  aria-current={isActive ? "page" : undefined}
                  onClick={(event) => handleNavigation(event, item.id)}
                  className={`relative inline-flex min-h-10 items-center rounded-full px-3.5 text-[0.8rem] font-medium transition-colors duration-200 lg:px-4 ${
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-navigation-indicator"
                      className="absolute inset-0 rounded-full border border-border/80 bg-secondary/65 shadow-[inset_0_1px_0_var(--glass-border)]"
                      transition={{
                        duration: reduceMotion ? 0 : 0.28,
                        ease: motionEase,
                      }}
                    />
                  )}
                   <span className="relative z-10">
                     {copy.nav[item.id as keyof typeof copy.nav] ?? item.label}
                   </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <ThemeToggle />
            <LanguageSwitcher
              language={language}
              setLanguage={setLanguage}
              label={copy.language}
            />
            <CvButton
              showStatus={showCvStatus}
              onClick={handleCvClick}
              label={copy.hero.cv}
              unavailableLabel={copy.hero.cvUnavailable}
            />
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            <ThemeToggle />
            <LanguageSwitcher
              language={language}
              setLanguage={setLanguage}
              label={copy.language}
            />
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border/80 bg-surface/55 text-foreground transition-colors hover:border-primary/50 hover:bg-secondary/60"
              onClick={() => setIsMenuOpen((open) => !open)}
               aria-label={isMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation-panel"
            >
              {isMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-navigation-panel"
              role="dialog"
               aria-label={copy.nav.mobile}
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
                ease: motionEase,
              }}
              className="glass-nav absolute inset-x-0 top-[calc(100%+0.65rem)] rounded-[1.5rem] p-2 sm:hidden"
            >
              <div className="flex flex-col gap-1">
                {navigationItems.map((item, index) => (
                  <a
                    key={item.id}
                    ref={index === 0 ? firstMenuLinkRef : undefined}
                    href={`#${item.id}`}
                    onClick={(event) => handleNavigation(event, item.id)}
                    className={`flex min-h-12 items-center rounded-xl px-4 text-sm font-medium transition-colors ${
                      activeId === item.id
                        ? "bg-secondary/70 text-foreground"
                        : "text-muted hover:bg-secondary/45 hover:text-foreground"
                    }`}
                  >
                     {copy.nav[item.id as keyof typeof copy.nav] ?? item.label}
                  </a>
                ))}
                <div className="my-1 h-px bg-border/70" />
                <CvButton
                  showStatus={showCvStatus}
                  onClick={handleCvClick}
                  fullWidth
                  label={copy.hero.cv}
                  unavailableLabel={copy.hero.cvUnavailable}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}

function CvButton({
  showStatus,
  onClick,
  fullWidth = false,
  label,
  unavailableLabel,
}: {
  showStatus: boolean;
  onClick: () => void;
  fullWidth?: boolean;
  label: string;
  unavailableLabel: string;
}) {
  return (
    <div className={`relative ${fullWidth ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={onClick}
        aria-describedby={showStatus ? "cv-status" : undefined}
        data-cv-path={CV_ASSET_PATH}
        className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-linear-to-r from-primary to-accent-end px-4 text-xs font-semibold text-primary-foreground shadow-[0_8px_24px_var(--glow)] transition-transform hover:-translate-y-0.5 active:translate-y-0 ${
          fullWidth ? "w-full" : ""
        }`}
      >
        <Download className="size-3.5" aria-hidden="true" />
        <span>{label}</span>
      </button>
      {showStatus && (
        <span
          id="cv-status"
          role="status"
          className={`absolute top-[calc(100%+0.5rem)] z-10 whitespace-nowrap rounded-lg border border-border bg-surface-elevated px-3 py-2 text-[0.7rem] text-muted shadow-soft ${
            fullWidth ? "left-1/2 -translate-x-1/2" : "right-0"
          }`}
        >
          {unavailableLabel}
        </span>
      )}
    </div>
  );
}

function LanguageSwitcher({
  language,
  setLanguage,
  label,
}: {
  language: "en" | "id";
  setLanguage: (language: "en" | "id") => void;
  label: string;
}) {
  return (
    <div
      className="language-switcher"
      role="group"
      aria-label={label}
    >
      {(["en", "id"] as const).map((option) => (
        <button
          key={option}
          type="button"
          className={language === option ? "language-option is-active" : "language-option"}
          onClick={() => setLanguage(option)}
          aria-pressed={language === option}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
