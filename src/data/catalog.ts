import ldBags from "@/assets/ld-bags.jpg";
import ppBags from "@/assets/pp-bags.jpg";
import flexoBags from "@/assets/flexo-bags.jpg";
import stretchFilms from "@/assets/stretch-films.jpg";
import bubbleWrap from "@/assets/bubble-wrap.jpg";
import boppTape from "@/assets/bopp-tape.jpg";

const IMG = {
  ld: ldBags,
  pp: ppBags,
  flexo: flexoBags,
  stretch: stretchFilms,
  bubble: bubbleWrap,
  bopp: boppTape,
};

export type Category = {
  slug: string;
  name: string;
  image: string;
  blurb: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string; // category slug
  short: string;
  description: string;
  features: string[];
  sizes: string[];
  image: string;
  featured?: boolean;
};

export const categories: Category[] = [
  { slug: "ld-bags", name: "LD Bags", image: IMG.ld, blurb: "Low-density poly bags and liners in all gauges." },
  { slug: "pp-bags", name: "PP Bags", image: IMG.pp, blurb: "Woven polypropylene sacks for bulk packing." },
  { slug: "flexo-bags", name: "HM & Flexo Printed Bags", image: IMG.flexo, blurb: "Custom multi-colour flexo printed packaging." },
  { slug: "stretch-films", name: "Stretch Films", image: IMG.stretch, blurb: "Hand and machine grade pallet wrapping films." },
  { slug: "bubble-wrap", name: "Bubble Wrap Rolls", image: IMG.bubble, blurb: "Air bubble rolls for safe transit protection." },
  { slug: "bopp-tape", name: "BOPP Tape", image: IMG.bopp, blurb: "Plain and printed self-adhesive carton tapes." },
];

export const categoryName = (slug: string) =>
  categories.find((c) => c.slug === slug)?.name ?? slug;

const f = (
  slug: string,
  name: string,
  category: string,
  short: string,
  image: string,
  sizes: string[],
  featured = false,
): Product => ({
  slug,
  name,
  category,
  short,
  image,
  sizes,
  featured,
  description: `${name} is supplied by GR Enterprises in bulk quantities to hotels, industries, institutes and general trade. Manufactured to consistent thickness and strength specifications, it is available in standard sizes as well as custom sizes and printing as per your requirement.`,
  features: [
    "Available in custom sizes, gauges and colours",
    "Bulk supply for hotels, industries and institutes",
    "Consistent quality with reliable monthly supply",
    "Competitive factory-direct pricing",
  ],
});

export const products: Product[] = [
  f("ld-liner-bags", "LD Liner Bags", "ld-bags", "Clear LD liner bags for cartons, drums and bulk packing.", IMG.ld, ["12x16 in", "18x24 in", "24x36 in", "Custom size"], true),
  f("ld-garbage-bags", "LD Garbage Bags", "ld-bags", "Heavy-duty disposal bags for hotels, hospitals and offices.", IMG.ld, ["19x21 in", "24x32 in", "30x37 in"], true),
  f("hm-carry-bags", "HM Carry Bags", "ld-bags", "Lightweight, high-strength HM bags for retail and dispatch.", IMG.ld, ["8x12 in", "10x14 in", "13x16 in"]),
  f("pp-woven-sacks", "PP Woven Sacks", "pp-bags", "Woven polypropylene sacks for grains, cement and chemicals.", IMG.pp, ["25 kg", "50 kg", "Custom"], true),
  f("pp-laminated-bags", "PP Laminated Bags", "pp-bags", "Laminated woven bags with moisture barrier finish.", IMG.pp, ["25 kg", "50 kg"]),
  f("bopp-laminated-bags", "BOPP Laminated Bags", "pp-bags", "Glossy BOPP laminated sacks with high-definition print.", IMG.pp, ["5 kg", "10 kg", "25 kg"], true),
  f("flexo-printed-bags", "Flexo Printed Bags", "flexo-bags", "Multi-colour flexo printed bags with your brand artwork.", IMG.flexo, ["Up to 6 colours", "Custom size"], true),
  f("hm-flexo-bags", "HM Flexo Printed Bags", "flexo-bags", "Printed HM bags for retail, food and general packing.", IMG.flexo, ["10x14 in", "13x18 in", "Custom"]),
  f("printed-grocery-sacks", "Printed Grocery Sacks", "flexo-bags", "Printed sacks for flour, rice, pulses and cement.", IMG.flexo, ["25 kg", "50 kg"]),
  f("stretch-film-hand-grade", "Stretch Film – Hand Grade", "stretch-films", "Clear hand-wrap film for manual pallet wrapping.", IMG.stretch, ["18 in x 15 mic", "18 in x 23 mic"], true),
  f("stretch-film-machine-grade", "Stretch Film – Machine Grade", "stretch-films", "High-yield film for automatic pallet wrapping machines.", IMG.stretch, ["20 in x 23 mic", "500 mm jumbo roll"], true),
  f("bubble-wrap-roll", "Air Bubble Wrap Roll", "bubble-wrap", "Cushioning rolls that protect fragile goods in transit.", IMG.bubble, ["1 m x 100 m", "1.2 m x 100 m"], true),
  f("bubble-wrap-bags", "Bubble Wrap Pouches", "bubble-wrap", "Ready-made bubble pouches for e-commerce dispatch.", IMG.bubble, ["6x8 in", "8x10 in", "10x12 in"]),
  f("bopp-tape-plain", "BOPP Tape – Plain", "bopp-tape", "Transparent and brown self-adhesive carton sealing tape.", IMG.bopp, ["48 mm x 65 m", "72 mm x 65 m"], true),
  f("bopp-tape-printed", "BOPP Tape – Printed", "bopp-tape", "Custom printed tape with your company name and logo.", IMG.bopp, ["48 mm x 65 m", "Custom width"]),
  f("masking-tape", "Masking & Specialty Tapes", "bopp-tape", "Masking, double-sided and floor marking tapes.", IMG.bopp, ["24 mm", "48 mm"]),
];

export const featuredProducts = products.filter((p) => p.featured);

export const COMPANY = {
  name: "GR Enterprises",
  tagline: "Packaging Solutions",
  subtitle: "Hotel, Industrial, Institute & General Suppliers",
  phone: "+91 75074 77191",
  phoneHref: "tel:+917507477191",
  phoneAlt: "+91 87675 32788",
  phoneAltHref: "tel:+918767532788",
  whatsapp: "https://wa.me/917507477191",
  email: "grenterprisesmn@gmail.com",
  address: "Sr No 48/1B/23/1, Rajmata Colony, Near Mali Samaj Mandir, Pune - 411048",
  hours: "Mon – Sat: 9:30 AM – 8:00 PM | Sunday: Closed",
  motto: "Quality Packaging • Strong Relationships • Lasting Trust",
};
