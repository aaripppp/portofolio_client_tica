"use client";

import { motion, useReducedMotion } from "motion/react";
import { educationEntries } from "@/data/education";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Education() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = getTranslations(language);

  return (
    <section
      id="education"
      className="timeline-section education-section relative isolate overflow-hidden py-24 sm:py-32 lg:py-40"
      aria-labelledby="education-title"
    >
      <div className="timeline-section-glow" aria-hidden="true" />
      <div className="container-shell relative z-10">
        <SectionIntro
          eyebrow={copy.education.eyebrow}
          title={copy.education.heading}
          titleId="education-title"
          reduceMotion={reduceMotion}
        />

        <div className="education-timeline relative mt-14 sm:mt-20">
          <motion.div
            className="timeline-line"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 1.1,
              ease: revealEase,
            }}
          />
          <div className="grid gap-10">
            {educationEntries.map((entry, index) => (
              <motion.article
                key={`${entry.institution}-${index}`}
                className="timeline-entry education-entry"
                initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.58,
                  delay: reduceMotion ? 0 : index * 0.08,
                  ease: revealEase,
                }}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <div className="education-date">{entry.period}</div>
                <div className="education-content">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
                    {language === "id" ? entry.degreeId ?? entry.degree : entry.degree}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl">
                    {entry.institution}
                  </h3>
                  {(
                    language === "id"
                      ? entry.fieldId ?? entry.field
                      : entry.field
                  ) && (
                    <p className="mt-2 text-base font-medium text-muted">
                      {language === "id" ? entry.fieldId ?? entry.field : entry.field}
                    </p>
                  )}
                  <p className="mt-5 max-w-2xl text-pretty leading-7 text-muted">
                    {language === "id"
                      ? entry.descriptionId ?? entry.description
                      : entry.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({
  eyebrow,
  title,
  titleId,
  reduceMotion,
}: {
  eyebrow: string;
  title: string;
  titleId: string;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.div
      className="max-w-2xl"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, ease: revealEase }}
    >
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="mt-5 text-4xl font-bold leading-none tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
    </motion.div>
  );
}
