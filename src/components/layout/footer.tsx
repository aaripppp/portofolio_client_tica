"use client";

import { ArrowUp, BriefcaseBusiness } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { startTransition, useEffect, useState } from "react";
import { navigationItems } from "@/data/navigation";
import { contactData } from "@/data/contact";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";
import { GmailBrandIcon, InstagramBrandIcon } from "@/components/ui/social-brand-icons";

export function Footer() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = getTranslations(language);
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    startTransition(() => {
      setYear(new Date().getFullYear());
    });
  }, []);

  return (
    <footer className="site-footer">
      <div className="container-shell">
        <div className="site-footer-main">
          <a
            href="#home"
            className="site-footer-wordmark"
            aria-label={copy.footer.backHome}
          >
            Tika<span>.</span>
          </a>

          <nav aria-label={copy.footer.navigation}>
            <ul className="site-footer-nav">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>
                    {copy.nav[item.id as keyof typeof copy.nav] ?? item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer-actions">
            {contactData.email && (
              <a
                href={`mailto:${contactData.email}`}
                className="site-footer-icon"
                aria-label="Email"
              >
                <GmailBrandIcon className="size-4" />
              </a>
            )}
            {contactData.instagram && (
              <a
                href={contactData.instagram}
                target="_blank"
                rel="noreferrer"
                className="site-footer-icon"
                aria-label="Instagram"
              >
                <InstagramBrandIcon className="size-4" />
              </a>
            )}
            {contactData.linkedin && (
              <a
                href={contactData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="site-footer-icon"
                aria-label="LinkedIn"
              >
                <BriefcaseBusiness className="size-4" />
              </a>
            )}
            <motion.button
              type="button"
              className="site-footer-top"
              onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              aria-label={copy.footer.top}
            >
              <ArrowUp className="size-4" />
              <span>{copy.footer.top}</span>
            </motion.button>
          </div>
        </div>

        <div className="site-footer-bottom">
          <span>© {year ?? ""} Tika. {copy.footer.copyright}</span>
          <span>{copy.footer.portfolio}</span>
        </div>
      </div>
    </footer>
  );
}
