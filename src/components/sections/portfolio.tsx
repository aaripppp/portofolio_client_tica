"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Image as ImageIcon,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { portfolioEntries, type PortfolioEntry } from "@/data/portfolio";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";

const revealEase = [0.22, 1, 0.36, 1] as const;
type PortfolioCopy = ReturnType<typeof getTranslations>["portfolio"];

export function Portfolio() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = getTranslations(language);
  const [selectedEntry, setSelectedEntry] = useState<PortfolioEntry | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: -1 | 1) => {
    const track = carouselRef.current;
    const firstCard = track?.querySelector<HTMLElement>(".portfolio-item");

    if (!track || !firstCard) return;

    track.scrollBy({
      left: direction * (firstCard.offsetWidth + 24),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="portfolio"
      className="content-section portfolio-section relative isolate overflow-hidden py-24 sm:py-32 lg:py-40"
      aria-labelledby="portfolio-title"
    >
      <div className="section-orb section-orb-left" aria-hidden="true" />
      <div className="container-shell relative z-10">
        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: revealEase }}
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              {copy.portfolio.eyebrow}
            </p>
            <h2
              id="portfolio-title"
              className="mt-5 text-4xl font-bold leading-none tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl"
            >
              {copy.portfolio.heading}
            </h2>
          </div>
          <div className="portfolio-carousel-controls" aria-label={copy.portfolio.carouselControls}>
            <button
              type="button"
              className="portfolio-carousel-button"
              onClick={() => scrollCarousel(-1)}
              aria-label={copy.portfolio.previous}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="portfolio-carousel-button"
              onClick={() => scrollCarousel(1)}
              aria-label={copy.portfolio.next}
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        <div ref={carouselRef} className="portfolio-carousel mt-12 sm:mt-16">
          {portfolioEntries.map((entry, index) => {
            const localizedEntry = localizePortfolioEntry(entry, language);

            return (
            <motion.button
              key={`${entry.title}-${index}`}
              type="button"
              className="portfolio-item group text-left"
              onClick={() => setSelectedEntry(entry)}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.56,
                delay: reduceMotion ? 0 : index * 0.08,
                ease: revealEase,
              }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              aria-label={`${copy.portfolio.viewDetails} ${localizedEntry.title}`}
            >
              <PortfolioVisual entry={localizedEntry} copy={copy.portfolio} />
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                    {localizedEntry.category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em] text-foreground">
                    {localizedEntry.title}
                  </h3>
                </div>
                {localizedEntry.year && (
                  <span className="mt-1 text-sm text-muted">{localizedEntry.year}</span>
                )}
              </div>
            </motion.button>
            );
          })}
        </div>
      </div>

      <PortfolioModal
        entry={selectedEntry}
        copy={copy.portfolio}
        language={language}
        onClose={() => setSelectedEntry(null)}
      />
    </section>
  );
}

function PortfolioVisual({ entry, copy }: { entry: PortfolioEntry; copy: PortfolioCopy }) {
  return (
    <div className="portfolio-visual">
      {entry.thumbnail ? (
        <Image
          src={entry.thumbnail}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="portfolio-empty-visual">
          <ImageIcon className="size-7" strokeWidth={1.4} aria-hidden="true" />
          <span>{copy.empty}</span>
        </div>
      )}
      <span className="portfolio-visual-arrow" aria-hidden="true">
        <ArrowUpRight className="size-4" />
      </span>
    </div>
  );
}

function PortfolioModal({
  entry,
  copy,
  language,
  onClose,
}: {
  entry: PortfolioEntry | null;
  copy: PortfolioCopy;
  language: "en" | "id";
  onClose: () => void;
}) {
  useEffect(() => {
    if (!entry) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [entry, onClose]);

  const localizedEntry = entry ? localizePortfolioEntry(entry, language) : null;

  return (
    <AnimatePresence>
      {entry && (
        <motion.div
          className="content-modal-backdrop"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            className="content-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.24, ease: revealEase }}
          >
            <button
              type="button"
              className="content-modal-close"
              onClick={onClose}
              aria-label={copy.close}
            >
              <X className="size-5" />
            </button>
            {localizedEntry?.thumbnail && (
              <div className="content-modal-media">
                <Image
                  src={localizedEntry.thumbnail}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 92vw, 48rem"
                  className="object-contain"
                />
              </div>
            )}
            <div className="content-modal-copy">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                {copy.modalCategory}: {localizedEntry?.category}
                {localizedEntry?.year ? ` · ${localizedEntry.year}` : ""}
              </p>
              <h3 id="portfolio-modal-title" className="mt-3 text-2xl font-semibold text-foreground">
                {localizedEntry?.title}
              </h3>
              <p className="mt-4 leading-7 text-muted">{localizedEntry?.description}</p>
              {localizedEntry?.documentation && localizedEntry.documentation.length > 0 && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {localizedEntry.documentation.map((image, index) => (
                    <div key={`${image}-${index}`} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                      <Image src={image} alt="" fill sizes="(max-width: 768px) 80vw, 24rem" className="object-contain" />
                    </div>
                  ))}
                </div>
              )}
              {localizedEntry?.externalUrl && (
                <a
                  href={localizedEntry.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent-end"
                >
                  {copy.openExternal} <ExternalLink className="size-4" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function localizePortfolioEntry(
  entry: PortfolioEntry,
  language: "en" | "id",
): PortfolioEntry {
  if (language === "en") return entry;

  return {
    ...entry,
    title: entry.titleId ?? entry.title,
    category: entry.categoryId ?? entry.category,
    year: entry.yearId ?? entry.year,
    description: entry.descriptionId ?? entry.description,
  };
}
