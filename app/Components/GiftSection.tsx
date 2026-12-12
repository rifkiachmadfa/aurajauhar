"use client";

import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Copy, Check, Gift, ShoppingBag } from "lucide-react";

interface WishlistItem {
  name: string;
  url?: string;
}

interface Props {
  data: {
    gift: {
      address: string;
      bankAccounts: { bank: string; accountNumber: string; accountName: string }[];
      wishlist?: WishlistItem[];
    };
  };
}

// Divider — identik dengan Hero/Quotes/DressCode.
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

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

// Kartu kaca — sama persis strukturnya dengan .quote-card (Quotes) dan
// .dc-color-card (DressCode): kaca ivory tipis di atas latar ivory.
function GlassCard({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        background: "color-mix(in srgb, var(--invitation-surface) 65%, transparent)",
        border: "1px solid var(--invitation-border)",
        borderRadius: 20,
        backdropFilter: "blur(8px)",
        boxShadow: "0 16px 40px -20px color-mix(in srgb, var(--invitation-forest) 16%, transparent)",
        padding: "22px 20px",
        position: "relative",
      }}
    >
      {children}
    </div>
  );
}

function CopyButton({ copied, onClick }: { copied: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        flexShrink: 0,
        fontFamily: "var(--font-body, sans-serif)",
        fontSize: "10px",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        border: copied ? "1px solid var(--invitation-forest)" : "1px solid var(--invitation-border)",
        borderRadius: 9999,
        background: copied ? "var(--invitation-forest)" : "color-mix(in srgb, var(--invitation-surface) 50%, transparent)",
        color: copied ? "var(--invitation-cream)" : "var(--invitation-muted-text)",
        padding: "8px 14px",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        gap: 6,
        transition: "all 0.25s ease",
      }}
    >
      {copied ? <Check style={{ width: 12, height: 12 }} /> : <Copy style={{ width: 12, height: 12 }} />}
      {copied ? "Tersalin" : "Salin"}
    </button>
  );
}

function BankCard({ account }: { account: { bank: string; accountNumber: string; accountName: string } }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(account.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div variants={fadeUp}>
      <GlassCard>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div>
            <p className="text-kicker" style={{ fontSize: 9, marginBottom: 4 }}>
              {account.bank}
            </p>
            <p style={{ color: "var(--invitation-muted-text)", fontSize: "0.72rem", marginBottom: 6 }}>
              {account.accountName}
            </p>
            <p
              style={{
                fontFamily: "var(--font-display, serif)",
                fontStyle: "italic",
                fontSize: "1.3rem",
                color: "var(--foreground)",
                letterSpacing: "0.03em",
              }}
            >
              {account.accountNumber}
            </p>
          </div>
          <CopyButton copied={copied} onClick={handleCopy} />
        </div>
      </GlassCard>
    </motion.div>
  );
}

// ── Kartu wishlist — nama barang + tombol "Beli" kalau ada link
// marketplace. Kalau `url` belum diisi, kartu tetap tampil tapi tanpa
// tombol (border putus-putus, label "Segera hadir") supaya daftarnya
// tetap lengkap walau sebagian link belum tersedia. ──────────────────
function WishlistCard({ item }: { item: WishlistItem }) {
  const hasLink = Boolean(item.url);

  const content = (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        background: hasLink ? "color-mix(in srgb, var(--invitation-surface) 65%, transparent)" : "color-mix(in srgb, var(--invitation-surface) 35%, transparent)",
        border: hasLink ? "1px solid var(--invitation-border)" : "1px dashed var(--invitation-border)",
        borderRadius: 16,
        padding: "14px 18px",
        backdropFilter: "blur(8px)",
        boxShadow: hasLink ? "0 12px 32px -18px color-mix(in srgb, var(--invitation-forest) 16%, transparent)" : "none",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-body, sans-serif)",
          fontSize: "0.88rem",
          fontWeight: 500,
          color: hasLink ? "var(--foreground)" : "var(--invitation-muted-text)",
        }}
      >
        {item.name}
      </p>

      {hasLink ? (
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            flexShrink: 0,
            fontFamily: "var(--font-body, sans-serif)",
            fontSize: "10px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--invitation-cream)",
            background: "var(--invitation-forest)",
            borderRadius: 9999,
            padding: "7px 14px",
          }}
        >
          <ShoppingBag style={{ width: 12, height: 12 }} />
          Beli
        </span>
      ) : (
        <span
          className="text-kicker"
          style={{ fontSize: 9, flexShrink: 0, opacity: 0.6 }}
        >
          Segera Hadir
        </span>
      )}
    </div>
  );

  if (!hasLink) {
    return <motion.div variants={fadeUp}>{content}</motion.div>;
  }

  return (
    <motion.a
      variants={fadeUp}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block hover:-translate-y-0.5 transition-transform"
    >
      {content}
    </motion.a>
  );
}

export default function GiftSection({ data }: Props) {
  const [addressCopied, setAddressCopied] = useState(false);

  const handleCopyAddress = async () => {
    await navigator.clipboard.writeText(data.gift.address);
    setAddressCopied(true);
    setTimeout(() => setAddressCopied(false), 2000);
  };

  const wishlist = data.gift.wishlist ?? [];
  const hasAddress = Boolean(data.gift.address);
  const hasAccounts = data.gift.bankAccounts.length > 0;

  if (!hasAddress && !hasAccounts) return null;

  return (
    <section className="bg-luxury-vignette relative py-24 px-6 overflow-hidden">
      <motion.div
        className="w-full h-px"
        style={{ background: "var(--invitation-muted)", opacity: 0.25 }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />

      <motion.div
        className="max-w-sm mx-auto relative z-10"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0 }}
      >
        <motion.div variants={fadeUp} className="text-center pt-10 pb-12">
          <p className="text-kicker text-[10px] uppercase mb-4">
            Hadiah &amp; Kado
          </p>
          <h2
            className="italic leading-tight"
            style={{
              color: "var(--foreground)",
              fontFamily: "var(--font-display, serif)",
              fontSize: "clamp(2.2rem, 8vw, 3rem)",
            }}
          >
            Tanda Kasih
          </h2>
          <div className="w-24 h-[2px] mx-auto mt-6 mb-6">
            <OrnamentDivider className="w-full h-full" />
          </div>
          <p
            style={{
              color: "var(--invitation-muted-text)",
              fontFamily: "var(--font-body, sans-serif)",
              fontSize: "0.85rem",
              lineHeight: 1.7,
              maxWidth: 280,
              margin: "0 auto",
            }}
          >
            Doa dan kehadiran Anda sudah merupakan hadiah terbaik bagi kami. Namun jika berkenan, silakan kirimkan melalui:
          </p>
        </motion.div>

        {hasAddress && (
        <motion.div variants={fadeUp} style={{ marginBottom: 24 }}>
          <GlassCard>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12, flex: 1 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    border: "2px solid var(--invitation-gold)",
                    boxShadow: "0 0 0 4px color-mix(in srgb, var(--invitation-forest) 3%, transparent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  <Gift style={{ width: 14, height: 14, color: "var(--invitation-forest)" }} />
                </div>
                <div>
                  <p className="text-kicker" style={{ fontSize: 9, marginBottom: 6 }}>
                    Alamat Pengiriman Kado
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-body, sans-serif)",
                      fontSize: "0.85rem",
                      color: "var(--foreground)",
                      lineHeight: 1.6,
                    }}
                  >
                    {data.gift.address}
                  </p>
                </div>
              </div>
              <CopyButton copied={addressCopied} onClick={handleCopyAddress} />
            </div>
          </GlassCard>
        </motion.div>
        )}

        {hasAccounts && (
        <motion.div variants={fadeUp} style={{ display: "flex", alignItems: "center", gap: 12, margin: "28px 0" }}>
          <div style={{ flex: 1, height: 1, background: "color-mix(in srgb, var(--invitation-forest) 8%, transparent)" }} />
          <p className="text-kicker" style={{ fontSize: 9, flexShrink: 0 }}>
            {hasAddress ? "atau transfer via" : "transfer via"}
          </p>
          <div style={{ flex: 1, height: 1, background: "color-mix(in srgb, var(--invitation-forest) 8%, transparent)" }} />
        </motion.div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {data.gift.bankAccounts.map((acc) => (
            <BankCard key={`${acc.bank}-${acc.accountNumber}`} account={acc} />
          ))}
        </div>

        {/* ── Wishlist / daftar kado barang ── */}
     
      </motion.div>

      <motion.div
        className="w-full h-px mt-16"
        style={{ background: "var(--invitation-muted)", opacity: 0.25 }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />
    </section>
  );
}