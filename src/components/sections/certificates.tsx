"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ExternalLink, FileBadge, FileText, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { certificateEntries, type CertificateEntry } from "@/data/certificates";
import { useLanguage } from "@/components/layout/language-provider";
import { getTranslations } from "@/data/translations";

const revealEase = [0.22, 1, 0.36, 1] as const;
type CertificatesCopy = ReturnType<typeof getTranslations>["certificates"];

export function Certificates() {
  const reduceMotion = useReducedMotion();
  const { language } = useLanguage();
  const copy = getTranslations(language);
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateEntry | null>(null);

  return (
    <section
      id="certificates"
      className="content-section certificates-section relative isolate overflow-hidden py-24 sm:py-32 lg:py-40"
      aria-labelledby="certificates-title"
    >
      <div className="container-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.6, ease: revealEase }}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
            {copy.certificates.eyebrow}
          </p>
          <h2
            id="certificates-title"
            className="mt-5 text-4xl font-bold leading-none tracking-[-0.055em] text-foreground sm:text-5xl lg:text-6xl"
          >
            {copy.certificates.heading}
          </h2>
        </motion.div>

        <div className="certificate-grid mt-14 sm:mt-20">
          {certificateEntries.map((certificate, index) => (
            <motion.button
              key={`${certificate.title}-${index}`}
              type="button"
              className="certificate-item group text-left"
              onClick={() => setSelectedCertificate(certificate)}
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
              aria-label={`${copy.certificates.preview} ${copy.certificates.items[index].title}`}
            >
              <CertificatePreview
                certificate={certificate}
                copy={copy.certificates}
                index={index}
              />
               <div className="certificate-copy mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                  {copy.certificates.items[index].date}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.025em] text-foreground">
                  {copy.certificates.items[index].title}
                </h3>
                <p className="mt-2 text-sm text-muted">{copy.certificates.items[index].issuer}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        copy={copy.certificates}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}

function CertificatePreview({
  certificate,
  copy,
  index,
}: {
  certificate: CertificateEntry;
  copy: CertificatesCopy;
  index: number;
}) {
  if (certificate.preview && certificate.previewType === "image") {
    return (
      <div className="certificate-preview">
        <Image
          src={certificate.preview}
          alt={copy.items[index].title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className="certificate-empty-preview">
      {certificate.previewType === "pdf" ? (
        <FileText className="size-8" strokeWidth={1.4} aria-hidden="true" />
      ) : (
        <FileBadge className="size-8" strokeWidth={1.4} aria-hidden="true" />
      )}
      <span>
          {certificate.preview ? copy.preview : copy.items[index].title}
      </span>
    </div>
  );
}

function CertificateModal({
  certificate,
  copy,
  onClose,
}: {
  certificate: CertificateEntry | null;
  copy: CertificatesCopy;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!certificate) return;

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
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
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
            className="content-modal certificate-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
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
            {certificate.preview && certificate.previewType === "image" && (
              <div className="certificate-modal-image">
                <Image
                  src={certificate.preview}
                  alt={copy.items[certificateEntries.indexOf(certificate)].title}
                  fill
                  sizes="(max-width: 768px) 92vw, 62rem"
                  className="object-contain"
                />
              </div>
            )}
            {certificate.preview && certificate.previewType === "pdf" && (
              <iframe
                src={certificate.preview}
                title={`${copy.items[certificateEntries.indexOf(certificate)].title} preview`}
                className="certificate-modal-pdf"
              />
            )}
            <div className="content-modal-copy">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
                {copy.items[certificateEntries.indexOf(certificate)].date}
              </p>
              <h3 id="certificate-modal-title" className="mt-3 text-2xl font-semibold text-foreground">
                {copy.items[certificateEntries.indexOf(certificate)].title}
              </h3>
              <p className="mt-2 text-muted">
                {copy.items[certificateEntries.indexOf(certificate)].issuer}
              </p>
              {copy.items[certificateEntries.indexOf(certificate)].description && (
                <p className="mt-4 leading-7 text-muted">
                  {copy.items[certificateEntries.indexOf(certificate)].description}
                </p>
              )}
              {certificate.verificationUrl && (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent-end"
                >
                  {copy.verify} <ExternalLink className="size-4" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
