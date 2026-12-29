"use client";

import {
  BookOpen,
  Code2,
  HeartHandshake,
  Languages,
  Laptop,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { skillGroups, type SkillGroup } from "@/data/skills";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";

const revealEase = [0.22, 1, 0.36, 1] as const;

export function Skills() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = getTranslations(language);

  return (
    <section
      id="skills"
      className="content-section skills-section relative isolate overflow-hidden py-24 sm:py-32 lg:py-40"
      aria-labelledby="skills-title"
    >
      <div className="section-orb section-orb-right" aria-hidden="true" />
      <div className="container-shell relative z-10">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: revealEase }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            {copy.skills.eyebrow}
          </p>
          <h2
            id="skills-title"
            className="mt-5 text-4xl font-bold leading-none tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl"
          >
            {copy.skills.heading}
          </h2>
        </motion.div>

        <div className="skills-grid mt-14 sm:mt-20">
          {skillGroups.map((group, index) => (
            <SkillGroupBlock
              key={group.label}
              group={group}
              translatedGroup={copy.skills.groups[index]}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillGroupBlock({
  group,
  translatedGroup,
  index,
  reduceMotion,
}: {
  group: SkillGroup;
  translatedGroup: {
    label: string;
    description: string;
    items: readonly string[];
  };
  index: number;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.article
      className="skill-group"
      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion ? 0 : 0.56,
        delay: reduceMotion ? 0 : index * 0.07,
        ease: revealEase,
      }}
    >
      <div className="flex items-start gap-4">
        <SkillIcon type={group.items[0]?.icon ?? "professional"} />
        <div>
          <h3 className="text-lg font-semibold tracking-[-0.025em] text-foreground">
            {translatedGroup.label}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted">{translatedGroup.description}</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {group.items.map((item, itemIndex) => (
          <span key={item.name} className="skill-pill">
            {translatedGroup.items[itemIndex] ?? item.name}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

function SkillIcon({ type }: { type: SkillGroup["items"][number]["icon"] }) {
  const Icon =
    type === "professional"
      ? BookOpen
      : type === "interpersonal"
        ? HeartHandshake
        : type === "digital"
          ? Laptop
          : type === "language"
            ? Languages
            : Code2;

  return (
    <span className="skill-icon" aria-hidden="true">
      <Icon className="size-5" strokeWidth={1.7} />
    </span>
  );
}
