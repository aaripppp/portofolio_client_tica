"use client";

import {
  Download,
  BriefcaseBusiness,
  MapPin,
  MessageCircle,
} from "lucide-react";
import type { ComponentType } from "react";
import { motion, useReducedMotion } from "motion/react";
import { contactData } from "@/data/contact";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";
import { GmailBrandIcon, InstagramBrandIcon } from "@/components/ui/social-brand-icons";

const revealEase = [0.22, 1, 0.36, 1] as const;

type ContactLink = {
  label: string;
  href: string;
    icon: ComponentType<{ className?: string }>;
  external?: boolean;
};
type ContactCopy = ReturnType<typeof getTranslations>["contact"];

export function Contact() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = getTranslations(language);
  const links = getContactLinks(copy.contact);

  return (
    <section
      id="contact"
      className="contact-section relative isolate overflow-hidden py-24 sm:py-32 lg:py-40"
      aria-labelledby="contact-title"
    >
      <div className="contact-section-orb" aria-hidden="true" />
      <motion.div
        className="container-shell relative z-10"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reduceMotion ? 0 : 0.7, ease: revealEase }}
      >
        <div className="contact-panel">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            {copy.contact.eyebrow}
          </p>
          <h2
            id="contact-title"
            className="mt-5 max-w-3xl text-5xl font-bold leading-[0.92] tracking-[-0.06em] text-foreground sm:text-6xl lg:text-8xl"
          >
            {copy.contact.heading}
          </h2>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-muted sm:text-xl">
            {copy.contact.closing}
          </p>
          <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted">
            <MapPin className="size-4 text-primary" aria-hidden="true" />
            {copy.contact.location}
          </p>

          {links.length > 0 ? (
            <div className="contact-links mt-10">
              {links.map(({ label, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer" : undefined}
                  className="contact-link"
                >
                  <Icon className="size-5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          ) : (
            <p className="mt-10 text-sm text-muted">
              {copy.contact.linksUnavailable}
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
}

function getContactLinks(copy: ContactCopy): ContactLink[] {
  const links: ContactLink[] = [];

  if (contactData.email) {
    links.push({
      label: copy.email,
      href: `mailto:${contactData.email}`,
      icon: GmailBrandIcon,
    });
  }

  if (contactData.whatsapp) {
    links.push({
      label: copy.whatsapp,
      href: contactData.whatsapp,
      icon: MessageCircle,
      external: true,
    });
  }

  if (contactData.instagram) {
    links.push({
      label: copy.instagram,
      href: contactData.instagram,
      icon: InstagramBrandIcon,
      external: true,
    });
  }

  if (contactData.linkedin) {
    links.push({
      label: copy.linkedin,
      href: contactData.linkedin,
      icon: BriefcaseBusiness,
      external: true,
    });
  }

  if (contactData.cvPath) {
    links.push({
      label: copy.cv,
      href: contactData.cvPath,
      icon: Download,
    });
  }

  return links;
}
