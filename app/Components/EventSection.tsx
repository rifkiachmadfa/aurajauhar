"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Clock, MapPin, ExternalLink, Users } from "lucide-react";

interface EventDetail {
  name: string;
  day: string;
  date: string;
  hijriDate?: string;
  time?: string;
  venue?: string;
  address?: string;
  // Foto di bagian atas kartu — path ke public/ (mis. "/karosel/akad.jpg").
  // Kalau tidak diisi, fallback ke foto pasangan default.
  image?: string;
}

interface Props {
  data: {
    pengajian: EventDetail;
    resepsi: EventDetail;
    googleMapsEmbed: string;
    googleMapsUrl: string;
  };
}

// ── Diselaraskan dengan HeroSection / QuotesSection / CountdownSection ──
const OrnamentDivider = ({
  className = "",
  color = "var(--invitation-muted)",
}: {
  className?: string;
  color?: string;
}) => (
  <svg viewBox="0 0 160 4" fill="none" className={className} aria-hidden="true">
    <line x1="0" y1="2" x2="160" y2="2" stroke={color} strokeWidth="1" />
  </svg>
);

// ── Animation Variants ────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

// ── Pemisah tanggal: "31 Desember 2025" → { day: "31", rest: "Desember 2025" }
function splitDate(date: string) {
  const parts = date.trim().split(" ");
  if (parts.length < 2) return { day: date, rest: "" };
  return { day: parts[0], rest: parts.slice(1).join(" ") };
}

// ── Event Card ────────────────────────────────────────────────────

function EventCard({
  event,
  onOpenMaps,
}: {
  event: EventDetail;
  onOpenMaps?: () => void;
}) {
  const { day, rest } = splitDate(event.date);

  return (
    <motion.div variants={fadeUp} className="event-card">
      {/* ── Frame foto di bagian atas ── */}
      <div className="event-photo">
        <Image
          src={event.image || "/1.jpeg"}
          alt={event.name}
          fill
          className="object-cover"
          sizes="(min-width: 640px) 420px, 100vw"
        />
      </div>

      {/* ── Body: sidebar label vertikal + detail acara ── */}
      <div className="event-body">
        <div className="event-side">
          <span>{event.name}</span>
        </div>

        <div className="event-main">
          {/* Tanggal besar */}
          <div className="event-date-row">
            <span className="event-day-number">{day}</span>
            <span className="event-day-text">
              {event.day},<br />
              {rest}
              {event.hijriDate && (
                <>
                  <br />
                  {event.hijriDate}
                </>
              )}
            </span>
          </div>
          <div className="event-date-underline" />

          {/* Waktu */}
          {event.time && (
            <div className="event-detail-row">
              <Clock size={15} style={{ color: "var(--invitation-muted-text)", flexShrink: 0, marginTop: 2 }} />
              <p className="event-time">{event.time}</p>
            </div>
          )}

          {/* Lokasi */}
          {event.venue ? (
            <>
              <p className="event-label">Lokasi Acara</p>
              <p className="event-address">
                Bertempat di<br />
                {event.venue}
                {event.address && `, ${event.address}`}
              </p>
            </>
          ) : (
            <p className="event-address">Waktu dan lokasi akan diinformasikan.</p>
          )}

          {/* Tombol Google Maps */}
          {onOpenMaps && (
            <button className="event-maps-btn" onClick={onOpenMaps}>
              <Users size={14} />
              Google Maps
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ── Main Section ──────────────────────────────────────────────────

export default function EventSection({ data }: Props) {
  const openMaps = () => window.open(data.googleMapsUrl, "_blank");

  return (
    <>
      <style>{`
        /* ── Kartu acara — frame foto di atas, badan kartu senada
           dengan bahasa desain botanical (bukan lagi scrapbook
           dengan tape & garis putus-putus). ── */
        .event-card {
          background: var(--invitation-surface);
          border-radius: 28px;
          overflow: hidden;
          box-shadow: 0 24px 60px -24px color-mix(in srgb, var(--invitation-forest) 18%, transparent);
          border: 1px solid var(--invitation-border);
        }

        .event-photo {
          position: relative;
          width: 100%;
          height: 220px;
        }

        .event-body {
          display: flex;
        }

        .event-side {
          width: 56px;
          flex-shrink: 0;
          background: var(--invitation-forest);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px 0;
        }
        .event-side span {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          color: color-mix(in srgb, var(--invitation-cream) 92%, transparent);
          letter-spacing: 0.3em;
          text-transform: uppercase;
          font-size: 11px;
          font-family: var(--font-body, sans-serif);
          white-space: nowrap;
        }

        .event-main {
          flex: 1;
          padding: 28px 24px 26px;
          min-width: 0;
        }

        .event-date-row {
          display: flex;
          align-items: baseline;
          gap: 14px;
        }
        .event-day-number {
          font-family: var(--font-display, serif);
          font-weight: 700;
          font-size: 3rem;
          line-height: 1;
          color: var(--foreground);
        }
        .event-day-text {
          font-family: var(--font-body, sans-serif);
          font-size: 13px;
          line-height: 1.4;
          color: var(--invitation-muted-text);
        }
        .event-date-underline {
          height: 1px;
          width: 100%;
          margin: 14px 0 18px;
          background: color-mix(in srgb, var(--invitation-forest) 12%, transparent);
        }

        .event-detail-row {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 18px;
        }
        .event-time {
          font-family: var(--font-body, sans-serif);
          font-size: 13px;
          color: var(--foreground);
        }

        .event-label {
          font-family: var(--font-body, sans-serif);
          font-weight: 600;
          font-size: 13px;
          color: var(--foreground);
          margin-bottom: 8px;
        }
        .event-address {
          font-family: var(--font-display, serif);
          font-style: italic;
          font-size: 14px;
          line-height: 1.6;
          color: var(--invitation-muted-text);
          margin-bottom: 22px;
        }

        .event-maps-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 22px;
          border-radius: 999px;
          border: none;
          background: var(--invitation-forest);
          color: var(--invitation-cream);
          font-family: var(--font-body, sans-serif);
          font-size: 12px;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: filter 0.2s ease, transform 0.2s ease;
        }
        .event-maps-btn:hover {
          filter: brightness(1.08);
          transform: translateY(-1px);
        }

        /* ── Peta ── */
        .map-frame {
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 24px 60px -24px color-mix(in srgb, var(--invitation-forest) 16%, transparent);
          border: 1px solid var(--invitation-border);
          background: var(--invitation-surface);
        }
        .map-footer {
          background: var(--invitation-surface);
          border-top: 1px solid var(--invitation-border);
          padding: 14px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .map-footer-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 18px;
          border-radius: 999px;
          border: 1px solid var(--invitation-border);
          background: transparent;
          color: var(--foreground);
          font-family: var(--font-body, sans-serif);
          font-size: 12px;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .map-footer-btn:hover {
          background: color-mix(in srgb, var(--invitation-forest) 4%, transparent);
        }

        .dot-div {
          display: flex; align-items: center; justify-content: center; gap: 6px;
        }
        .dot-div span {
          width: 4px; height: 4px; border-radius: 50%; display: inline-block;
        }
      `}</style>

      <section className="bg-luxury-vignette relative overflow-hidden py-20 px-6">
        {/* ── Top separator ── */}
        <motion.div
          className="w-full h-px"
          style={{ background: "color-mix(in srgb, var(--invitation-forest) 6%, transparent)" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />

        <motion.div
          className="max-w-md mx-auto relative z-10"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0 }}
        >
          {/* ── Section header ── */}
          <motion.div variants={fadeUp} className="text-center pt-12 pb-12">
            <p className="text-kicker text-[10px] uppercase mb-3">
              Rangkaian Acara
            </p>
            <h2
              className="italic"
              style={{
                color: "var(--foreground)",
                fontFamily: "var(--font-display, serif)",
                fontSize: "clamp(2.2rem, 7vw, 3rem)",
                lineHeight: 1.1,
              }}
            >
              Waktu &amp; Tempat
            </h2>

            <div className="dot-div mt-5">
              <div className="h-px w-10" style={{ background: "var(--invitation-muted)" }} />
              <span style={{ background: "var(--invitation-gold)" }} />
              <div className="h-px w-10" style={{ background: "var(--invitation-muted)" }} />
            </div>
          </motion.div>

          {/* ── Event Cards ── */}
          <div className="flex flex-col gap-10">
            <EventCard event={data.pengajian} onOpenMaps={openMaps} />
            {/* <EventCard event={data.resepsi} /> */}
          </div>

          {/* ── Divider ── */}
          <motion.div variants={fadeUp} className="flex justify-center py-10">
            <OrnamentDivider className="w-24 h-1" />
          </motion.div>

          {/* ── Map ── */}
          <motion.div variants={fadeUp} className="map-frame">
            <iframe
              src={data.googleMapsEmbed}
              width="100%"
              height="280"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-footer">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <MapPin size={14} style={{ color: "var(--invitation-muted-text)", flexShrink: 0 }} />
                <p style={{
                  color: "var(--invitation-muted-text)",
                  fontSize: "0.72rem",
                  fontFamily: "var(--font-body, sans-serif)",
                  lineHeight: 1.4,
                }}>
                  {data.pengajian.venue}
                </p>
              </div>
              <button className="map-footer-btn" onClick={openMaps}>
                Buka Maps
                <ExternalLink size={12} />
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Bottom separator ── */}
        <motion.div
          className="w-full h-px mt-16"
          style={{ background: "color-mix(in srgb, var(--invitation-forest) 6%, transparent)" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </section>
    </>
  );
}