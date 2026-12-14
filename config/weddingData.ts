import heroImage from "../public/bg.jpeg";
import coupleImage from "../public/bg.jpeg";

// Sumber tunggal data pernikahan. Field yang belum diberikan klien dibiarkan
// kosong: section/elemen terkait otomatis disembunyikan, jangan diisi dummy.

interface Person {
  name: string;
  fullName: string;
  photo: string;
  father?: string;
  mother: string;
  birthOrder: string;
  instagram: string;
}

interface EventDetail {
  name: string;
  day: string;
  date: string;
  hijriDate?: string;
  time?: string;
  venue?: string;
  address?: string;
  image?: string;
}

interface Milestone {
  year: string;
  title: string;
  description: string;
  image?: string;
}

const groom: Person = {
  name: "Jauhar",
  fullName: "M. Jauhar Ismeth A",
  photo: "/AURAJAUHAR-71.jpg.jpeg", // TODO: ganti dengan foto Jauhar
  mother: "Eti Rosmawati Noor",
  birthOrder: "Anak ke-4 dari 4 bersaudara",
  instagram: "",
};

const bride: Person = {
  name: "Aura",
  fullName: "Aura Septiara Putri",
  photo: "/AURAJAUHAR-43.jpg.jpeg", // TODO: ganti dengan foto Aura
  father: "Fatahillah Zulkarnaen",
  mother: "Sri Maryati",
  birthOrder: "Anak ke-2 dari 3 bersaudara",
  instagram: "",
};

// ── Acara utama ──
const pengajian: EventDetail = {
  image: "/AURAJAUHAR-18.jpg.jpeg",
  name: "Pengajian Pra Nikah",
  day: "Sabtu",
  date: "02 Januari 2027",
  hijriDate: "24 Rajab 1448 H",
  time: "10.00 – 14.00 WIB",
  venue: "Jl. Sukamaju Gondangdia Residence 2 Blok N no.10",
  address: "RT 05 RW 07, Cipadung Kulon, Panyileukan, Bandung. 40614",
};

// ── Resepsi: jam & lokasi belum diberikan ──
const resepsi: EventDetail = {
  name: "Resepsi",
  day: "Selasa",
  date: "05 Januari 2027",
  image: "/resepsi.jpeg",
};

const ourStory: {
  kicker: string;
  title: string;
  openingQuote?: string;
  milestones: Milestone[];
} = {
  kicker: "Cerita Kami",
  title: "Perjalanan Kami",
  milestones: [],
};

const dressCode: {
  theme: string;
  description: string;
  colors: { name: string; hex: string }[];
  avoidColors: string[];
  male: string;
  female: string;
} = {
  theme: "",
  description: "",
  colors: [],
  avoidColors: [],
  male: "",
  female: "",
};

const gift: {
  address: string;
  contactPerson: string;
  contactPhone: string;
  bankAccounts: { bank: string; accountNumber: string; accountName: string }[];
  wishlist: { name: string; url?: string }[];
} = {
  address: "",
  contactPerson: "",
  contactPhone: "",
  bankAccounts: [],
  wishlist: [],
};

export const weddingData = {
  groom,
  bride,
  heroImage,
  coupleImage,
  // Target hitung mundur: 02 Januari 2027, 10.00 WIB (UTC+7)
  weddingDate: "2027-01-02T10:00:00+07:00",
  heroGallery: [ "/AURAJAUHAR-37 (2).jpg.jpeg", "/AURAJAUHAR-8.jpg (1).jpeg", "/AURAJAUHAR-40 (1).jpg.jpeg"],
  pengajian,
  resepsi,
  googleMapsEmbed:
    "https://www.google.com/maps?q=Gondangdia+Residence+2,+Jl.+Sukamaju,+Cipadung+Kulon,+Panyileukan,+Bandung&output=embed",
  googleMapsUrl: "https://maps.app.goo.gl/QiGit27fY7fD7pmT6?g_st=ac",
  // Gambar preview link / lampiran WhatsApp (URL absolut). Kosong = tanpa gambar.
  shareImage: "",
  quranQuote: {
    arabic:
      "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ",
    translation:
      "Sesungguhnya jika kamu bersyukur, niscaya Aku akan menambah (nikmat) kepadamu. Tetapi jika kamu mengingkari (nikmat-Ku), maka pasti azab-Ku sangat berat.",
    source: "QS. Ibrahim: 7",
  },
  dressCode,
  gift,
  ourStory,
  closing: {
    quote: "",
    quoteSource: "",
    message:
      "Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Atas kehadiran dan doa restu yang diberikan, kami mengucapkan terima kasih yang sebesar-besarnya.",
  },
  rsvpWhatsApp: "",
};
