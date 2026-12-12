import prisma from "@/lib/db";
import { notFound } from "next/navigation";
import InvitationClient from "@/app/InvitationPageClient";
import { weddingData } from "@/config/weddingData";
import type { Metadata } from "next";
import { getKaroselImages } from "@/lib/getKaroselImages";

type Props = {
  params: Promise<{ slug: string }>;
};

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const guest = await prisma.guest.findUnique({ where: { slug } });

  const { groom, bride, pengajian, shareImage } = weddingData;

  const coupleTitle = `${bride.name} & ${groom.name}`;

  const title = `Undangan ${pengajian.name} ${coupleTitle}`;

  const invitation = `dengan memohon rahmat dan ridho Allah SWT, kami mengundang Anda untuk hadir di acara ${pengajian.name} ${coupleTitle} pada ${pengajian.day}, ${pengajian.date} pukul ${pengajian.time}.`;

  const description = guest
    ? `Kepada Yth. ${guest.name}, ${invitation}`
    : invitation.charAt(0).toUpperCase() + invitation.slice(1);

  const url = `${SITE_URL}/invitation/${slug}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: `Undangan ${coupleTitle}`,
      images: shareImage ? [{ url: shareImage, alt: title }] : [],
      type: "website",
      locale: "id_ID",
    },
    twitter: {
      card: shareImage ? "summary_large_image" : "summary",
      title,
      description,
      images: shareImage ? [shareImage] : [],
    },
  };
}

export default async function GuestInvitationPage({ params }: Props) {
  const { slug } = await params;
  const guest = await prisma.guest.findUnique({ where: { slug } });
  if (!guest) notFound();

  const carouselImages = getKaroselImages();

  return (
    <InvitationClient
      guestName={guest.name}
      data={weddingData}
      carouselImages={carouselImages}
    />
  );
}