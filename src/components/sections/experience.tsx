"use client";

import { motion, useReducedMotion } from "motion/react";
import { experienceEntries } from "@/data/experience";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = getTranslations(language);

  return (
    <section
      id="experience"
      className="timeline-section experience-section relative isolate overflow-hidden py-24 sm:py-32 lg:py-40"
      aria-labelledby="experience-title"
    >
      <div className="experience-section-orb" aria-hidden="true" />
      <div className="container-shell relative z-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.5fr)] lg:gap-20">
          <motion.div
            className="self-start lg:sticky lg:top-32"
            initial={{ opacity: 0, x: reduceMotion ? 0 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, ease: revealEase }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              {copy.experience.eyebrow}
            </p>
            <h2
              id="experience-title"
              className="mt-5 max-w-sm text-4xl font-bold leading-[0.98] tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl"
            >
              {copy.experience.heading}
            </h2>
            <p className="mt-6 max-w-xs leading-7 text-muted">
              {copy.experience.intro}
            </p>
          </motion.div>

          <div className="experience-list relative">
            <motion.div
              className="experience-line"
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: reduceMotion ? 0 : 1.1, ease: revealEase }}
            />
            <div className="grid gap-5">
              {experienceEntries.map((entry, index) => (
                <motion.article
                  key={`${entry.organization}-${index}`}
                  className="experience-entry group"
                  initial={{ opacity: 0, x: reduceMotion ? 0 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.58,
                    delay: reduceMotion ? 0 : index * 0.08,
                    ease: revealEase,
                  }}
                >
                  <span className="experience-dot" aria-hidden="true" />
                  <div className="experience-entry-inner">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                        {copy.experience.categories[entry.category]}
                      </p>
                      <time className="text-sm font-medium text-muted">
                        {copy.experience.periods[index]}
                      </time>
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl">
                      {copy.experience.positions[index]}
                    </h3>
                    <p className="mt-2 font-medium text-muted">{entry.organization}</p>
                    <p className="mt-5 max-w-2xl text-pretty leading-7 text-muted">
                      {copy.experience.descriptions[index]}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
