"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { AmbientBackground } from "@/components/ui/ambient-background";
import { CV_ASSET_PATH } from "@/data/navigation";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = getTranslations(language);
  const [showCvStatus, setShowCvStatus] = useState(false);
  const revealTransition = {
    duration: reduceMotion ? 0 : 0.56,
    ease: revealEase,
  };

  const handlePortfolioClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const portfolioSection = document.getElementById("portfolio");

    if (!portfolioSection) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    portfolioSection.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "#portfolio");
  };

  return (
    <section
      id="home"
      className="hero-section relative isolate min-h-[100svh] overflow-hidden"
      aria-labelledby="hero-title"
    >
      <AmbientBackground />

      <div className="container-shell relative z-10 grid min-h-[100svh] items-center gap-6 pb-12 pt-32 sm:gap-10 sm:pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-10 lg:pt-28">
        <motion.div
          className="flex flex-col items-start lg:col-span-7"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.075 } },
          }}
        >
          <motion.div
            className="mb-5 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-primary sm:mb-6"
            variants={revealVariants}
            transition={revealTransition}
          >
            <span className="h-px w-8 bg-linear-to-r from-primary to-accent-end sm:w-10" />
              <span>{copy.hero.greeting}</span>
          </motion.div>

          <motion.h1
            id="hero-title"
            className="max-w-full text-[clamp(5.25rem,22vw,10rem)] font-bold leading-[0.82] tracking-[-0.065em] text-foreground"
            variants={revealVariants}
            transition={revealTransition}
          >
            <span className="sr-only">Tika.</span>
            <span aria-hidden="true">
              Tik<span className="gradient-text">a.</span>
            </span>
          </motion.h1>

          <motion.p
            className="mt-8 max-w-xl text-pretty text-xl font-semibold leading-[1.18] tracking-[-0.035em] text-foreground sm:mt-10 sm:text-2xl lg:text-[2rem]"
            variants={revealVariants}
            transition={revealTransition}
          >
            {copy.hero.introduction}
          </motion.p>

          <motion.p
            className="mt-4 max-w-md text-pretty text-base leading-7 text-muted sm:mt-5"
            variants={revealVariants}
            transition={revealTransition}
          >
            {copy.hero.description}
          </motion.p>

          <motion.div
            className="mt-8 flex w-full flex-wrap items-center gap-3 sm:mt-10 sm:w-auto sm:gap-4"
            variants={revealVariants}
            transition={revealTransition}
          >
            <motion.a
              href="#portfolio"
              onClick={handlePortfolioClick}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-linear-to-r from-primary to-accent-end px-5 text-sm font-semibold text-primary-foreground shadow-[0_12px_34px_var(--glow)] transition-shadow hover:shadow-[0_16px_42px_var(--glow)] sm:px-6"
            >
              <span>{copy.hero.portfolio}</span>
              <ArrowUpRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>

            <motion.button
              type="button"
              onClick={() => setShowCvStatus(true)}
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              aria-describedby={showCvStatus ? "hero-cv-status" : undefined}
              data-cv-path={CV_ASSET_PATH}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-glass-border bg-glass-surface px-5 text-sm font-semibold text-foreground backdrop-blur-xl transition-colors hover:border-primary/50 hover:bg-secondary/55 sm:px-6"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>{copy.hero.cv}</span>
            </motion.button>
          </motion.div>

          {showCvStatus && (
            <motion.p
              id="hero-cv-status"
              role="status"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              className="mt-3 text-xs text-muted"
            >
              {copy.hero.cvUnavailable}
            </motion.p>
          )}
        </motion.div>

        <motion.div
          className="hero-portrait-stage relative mx-auto flex min-h-[24rem] w-full max-w-[36rem] items-end justify-center lg:col-span-5 lg:min-h-[42rem]"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.18,
            ease: revealEase,
          }}
        >
          <div className="hero-portrait-shape hero-portrait-shape-main" />
          <div className="hero-portrait-shape hero-portrait-shape-secondary" />
          <div className="hero-portrait-glow" />
          <motion.div
            className="hero-portrait-image relative z-10 w-[min(88vw,31rem)] sm:w-[min(76vw,32rem)] lg:w-[min(42vw,34rem)]"
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={
              reduceMotion
                ? undefined
                : { duration: 7, repeat: Infinity, ease: "easeInOut" }
            }
            whileHover={reduceMotion ? undefined : { y: -10, scale: 1.015 }}
          >
            <Image
              src="/images/tica-rbg.png"
              alt="Portrait of Tika"
              width={981}
              height={1604}
              priority
              sizes="(max-width: 640px) 88vw, (max-width: 1024px) 76vw, 42vw"
              className="h-auto w-full object-contain"
            />
          </motion.div>
          <span className="hero-sparkle hero-sparkle-one" />
          <span className="hero-sparkle hero-sparkle-two" />
          <span className="hero-sparkle hero-sparkle-three" />
        </motion.div>
      </div>
    </section>
  );
}

const revealVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};
