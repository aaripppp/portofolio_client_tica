"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";

const revealEase = [0.22, 1, 0.36, 1] as const;

export function About() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = getTranslations(language);
  const revealTransition = {
    duration: reduceMotion ? 0 : 0.62,
    ease: revealEase,
  };

  return (
    <section
      id="about"
      className="about-section relative isolate overflow-hidden py-24 sm:py-32 lg:py-40"
      aria-labelledby="about-title"
    >
      <div className="about-section-wash" aria-hidden="true" />

      <div className="container-shell relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <motion.div
          className="about-portrait-column lg:col-span-5"
          initial={{ opacity: 0, x: reduceMotion ? 0 : -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={revealTransition}
          >
            <div className="about-portrait-stage">
            <div className="about-portrait-shape about-portrait-shape-one" />
            <div className="about-portrait-shape about-portrait-shape-two" />
            <motion.div
              className="about-portrait-arch relative z-10"
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 8, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <div className="about-portrait">
                <Image
                  src="/images/tica-about.png"
                  alt="Portrait of Tika"
                  width={880}
                  height={1788}
                  sizes="(max-width: 1024px) 80vw, 36vw"
                  className="about-portrait-image h-full w-full object-cover object-top"
                />
              </div>
            </motion.div>
            <span className="about-spark about-spark-one" />
            <span className="about-spark about-spark-two" />
          </div>
        </motion.div>

        <motion.div
          className="about-copy flex flex-col lg:col-span-6 lg:col-start-7"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: reduceMotion ? 0 : 0.09 },
            },
          }}
        >
          <motion.p
            className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-primary"
            variants={revealVariants}
            transition={revealTransition}
          >
            {copy.about.eyebrow}
          </motion.p>
          <motion.h2
            id="about-title"
            className="max-w-xl text-balance text-4xl font-bold leading-[0.98] tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl"
            variants={revealVariants}
            transition={revealTransition}
          >
            {copy.about.heading}
          </motion.h2>
          <div className="mt-6 max-w-xl space-y-4 text-pretty text-lg leading-8 text-muted sm:text-xl">
            {copy.about.biography.map((paragraph) => (
              <motion.p
                key={paragraph}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  ease: revealEase,
                }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.div
            className="about-details mt-8 grid gap-0 sm:grid-cols-3"
            variants={revealVariants}
            transition={revealTransition}
          >
            <AboutDetail
              label={copy.about.details.education}
              value={copy.about.details.educationValue}
            />
            <AboutDetail
              label={copy.about.details.interests}
              value={copy.about.details.interestsValue}
            />
            <AboutDetail
              label={copy.about.details.goals}
              value={copy.about.details.goalsValue}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutDetail({ label, value }: { label: string; value: string }) {
  return (
    <div className="about-detail border-l border-border/80 py-4 pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
        {label}
      </p>
      <p className="mt-3 max-w-[15rem] text-sm leading-6 text-muted">{value}</p>
    </div>
  );
}

const revealVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};
