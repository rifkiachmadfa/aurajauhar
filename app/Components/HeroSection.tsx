"use client";
import { useEffect, useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ChevronDown } from "lucide-react";

interface Props {
  guestName: string;
  data: {
    heroImage: string | StaticImageData;
    heroGallery?: string[];
    groom: { name: string };
    bride: { name: string };
    pengajian: { name: string; date: string };
  };
}

// How long each slide stays on screen before the next one crossfades in.
const SLIDE_DURATION = 5000;

// ── Motion variants for the text/overlay content ────────────────────
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

// Slim divider — a single hairline, matching the plain rule used under
// the couple's names in the reference design (no ornamental mark).
const OrnamentDivider = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 160 4" fill="none" className={className} aria-hidden="true">
    <line x1="0" y1="2" x2="160" y2="2" stroke="color-mix(in srgb, var(--invitation-cream) 75%, transparent)" strokeWidth="1" />
  </svg>
);

export default function HeroSection({ guestName, data }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // The hero photo frame now fills almost the entire viewport, and
  // cycles through several photos like an automatic slideshow instead
  // of showing a single static image. `heroGallery` is the array of
  // slides; when a client only supplies one photo (or none yet), the
  // frame simply shows it as a static image with no slideshow chrome.
  const slides =
    data.heroGallery && data.heroGallery.length > 0
      ? data.heroGallery
      : ["/couple.png"];

  // Slideshow rotation now runs regardless of the user's reduced-motion
  // preference — only the zoom/scale animation respects that setting.
  // This way the photos still change even on devices/browsers where
  // "Reduce Motion" is turned on.
  const hasMultipleSlides = slides.length > 1;

  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!hasMultipleSlides) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, SLIDE_DURATION);
    return () => clearInterval(id);
  }, [hasMultipleSlides, slides.length]);

  const handleScrollDown = () => {
    sectionRef.current?.nextElementSibling?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[var(--invitation-forest)]"
      style={{ height: "100dvh" }}
    >
      {/* ── Full-bleed photo frame ──
          Fills essentially the whole screen (a hairline margin so the
          rounded frame edge is visible, matching the reference) instead
          of a small photo sitting inside a card. */}
      <div className="absolute inset-0 pb-10 sm:pb-14">
        <div className="relative h-full w-full overflow-hidden rounded-b-[9999px] [box-shadow:0_24px_60px_-16px_var(--invitation-shadow-strong)]">
          {/* ── Slideshow ── */}
          <AnimatePresence initial={false}>
            <motion.div key={index} className="absolute inset-0">
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1 }}
                animate={{ scale: hasMultipleSlides && !prefersReducedMotion ? 1.08 : 1 }}
                transition={{ duration: SLIDE_DURATION / 1000 + 1, ease: "linear" }}
              >
                <Image
                  src={slides[index]}
                  alt={`${data.bride.name} & ${data.groom.name}`}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Crossfade veil — a second layer that fades the *previous*
              frame out on top of the new one, giving a soft dissolve
              between slides rather than a hard cut. */}
          <AnimatePresence>
            <motion.div
              key={`veil-${index}`}
              className="absolute inset-0"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
              style={{ background: "var(--invitation-forest)" }}
            />
          </AnimatePresence>

          {/* Gradient veil for legible text at top & bottom — slightly
              lighter through the middle so more of the photo reads
              through, heavier at the very bottom for text contrast. */}
          <div className="absolute inset-0 bg-gradient-to-t from-invitation-forest-deep/80 via-invitation-forest-deep/5 to-invitation-forest-deep/25 pointer-events-none" />

          {/* ── Slide progress dashes (story-style) ── */}
          {slides.length > 1 && (
            <div className="absolute top-5 inset-x-5 sm:inset-x-6 flex gap-1.5 z-20">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className="h-[2px] flex-1 rounded-full overflow-hidden"
                  style={{ background: "color-mix(in srgb, var(--invitation-cream) 28%, transparent)" }}
                >
                  <motion.span
                    className="block h-full w-full origin-left"
                    style={{ background: "var(--invitation-cream)" }}
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX: i < index ? 1 : i === index ? 1 : 0,
                    }}
                    transition={
                      i === index
                        ? { duration: SLIDE_DURATION / 1000, ease: "linear" }
                        : { duration: 0.3 }
                    }
                  />
                </span>
              ))}
            </div>
          )}

          {/* ── Guest name pill ── */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute top-9 sm:top-10 inset-x-6 z-20 flex flex-col items-center gap-3"
          >
            <div
              className="text-center italic leading-snug text-invitation-cream/90"
              style={{
                fontFamily: "var(--font-display, serif)",
                fontSize: "clamp(0.95rem, 4vw, 1.1rem)",
                textShadow: "0 2px 12px color-mix(in srgb, var(--invitation-forest-deep) 45%, transparent)",
              }}
            >
              <p>Assalamualaikum warahmatullahi wabarakatuh</p>
              <p>Bismillahirrahmanirrahim</p>
            </div>
            <p
              className="text-[10px] tracking-[0.4em] uppercase text-invitation-cream/85 text-center break-words"
              style={{ fontFamily: "var(--font-body, sans-serif)" }}
            >
              Kepada Yth. <span className="text-invitation-cream">{guestName}</span>
            </p>
          </motion.div>

          {/* ── Main content, anchored at the bottom of the frame ── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="absolute inset-x-0 bottom-0 z-20 px-8 pb-12 sm:pb-14 pt-24 text-center"
          >
            <motion.p
              variants={fadeUp}
              className="text-[10px] tracking-[0.45em] uppercase text-invitation-cream/80 mb-3"
              style={{ fontFamily: "var(--font-body, sans-serif)" }}
            >
              The Wedding Of
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="italic leading-[1.05] break-words"
              style={{
                color: "var(--invitation-cream)",
                fontFamily: "var(--font-display, serif)",
                fontSize: "clamp(2.6rem, 13vw, 4rem)",
                textShadow: "0 4px 24px color-mix(in srgb, var(--invitation-forest-deep) 35%, transparent)",
              }}
            >
              {data.bride.name}
              <span style={{ color: "var(--invitation-gold-soft)" }}> &amp; </span>
              {data.groom.name}
            </motion.h1>

            <motion.div variants={fadeUp} className="w-32 h-[2px] mx-auto my-5">
              <OrnamentDivider className="w-full h-full" />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-sm sm:text-base font-semibold tracking-wide text-invitation-cream mb-4"
              style={{ fontFamily: "var(--font-body, sans-serif)" }}
            >
              {data.pengajian.name} · sabtu, {data.pengajian.date}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-sm sm:text-base font-semibold tracking-wide text-invitation-cream/90 max-w-[280px] mx-auto leading-relaxed"
              style={{ fontFamily: "var(--font-body, sans-serif)" }}
            >
              Kami berharap Anda menjadi bagian dari hari istimewa kami
            </motion.p>
          </motion.div>

          {/* ── Scroll cue, tucked into the corner of the frame ── */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            onClick={handleScrollDown}
            whileTap={{ scale: 0.92 }}
            aria-label="Gulir untuk melihat undangan selengkapnya"
            className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-20 w-10 h-10 rounded-full border border-invitation-cream/40 bg-invitation-cream/10 backdrop-blur-sm flex items-center justify-center cursor-pointer"
          >
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="flex"
            >
              <ChevronDown size={16} strokeWidth={1.5} color="var(--invitation-cream)" />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}