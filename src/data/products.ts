export type Locale = "en" | "id";

export type ProductId = "earrings" | "necklace" | "ring";

export type ProductLocalizedCopy = {
  category: string;
  name: string;
  subtitle: string;
  description: string;
  price: string;
  specs: {
    purityLabel: string;
    purity: string;
    gemstoneLabel: string;
    gemstone: string;
    weightLabel: string;
    weight: string;
    referenceLabel: string;
    reference: string;
  };
};

export type ProductGalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
};

export type JewelryProduct = {
  id: ProductId;
  indexLabel: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  auraClass: string;
  cursorShadowClass: string;
  shadowClass: string;
  floatClass: string;
  revealClass: string;
  imageWidthClass: string;
  /** Desktop grid placement & mobile 1-screen pyramid placement */
  wrapperClass: string;
  /** Subtle vertical stagger in showcase mode (cleared when selected) */
  restingOffsetClass: string;
  /** Direction this piece drifts when another piece is selected */
  exitDrift: { x: number; y: number };
  /** Target zoom scale when focused in the middle */
  focusScale: { desktop: number; mobile: number };
  /** Editorial gallery images shown in the detail page section below */
  gallery: ProductGalleryImage[];
  copy: Record<Locale, ProductLocalizedCopy>;
};

const DEFAULT_EDITORIAL_GALLERY: ProductGalleryImage[] = [
  {
    src: "/assets/pendant1.webp",
    width: 1583,
    height: 2216,
    alt: {
      en: "Fine gold pendant worn in natural daylight",
      id: "Liontin emas dikenakan dalam cahaya alami",
    },
    caption: {
      en: "Daylight Silhouette · Effortless Everyday Proportion",
      id: "Siluet Siang Hari · Proporsi Elegan Sehari-hari",
    },
  },
  {
    src: "/assets/pendant2.webp",
    width: 1125,
    height: 1500,
    alt: {
      en: "Emerald and diamond pendant styled for evening wear",
      id: "Liontin zamrud dan berlian untuk tampilan malam",
    },
    caption: {
      en: "Evening Radiance · Hand-Set Emerald & Diamond Halo",
      id: "Kilau Malam · Tatahan Zamrud & Berlian Manual",
    },
  },
  {
    src: "/assets/pendant3.jpeg",
    width: 452,
    height: 678,
    alt: {
      en: "Close-up detail of the emerald pendant held in hand",
      id: "Detail dekat liontin zamrud di genggaman tangan",
    },
    caption: {
      en: "Atelier Close-Up · Deep Facet Clarity & Fine Chain",
      id: "Detail Atelier · Kejernihan Faset & Rantai Halus",
    },
  },
];

export const JEWELRY_PRODUCTS: JewelryProduct[] = [
  {
    id: "earrings",
    indexLabel: "01",
    src: "/assets/earrings.webp",
    alt: "Ruby and diamond halo drop earrings",
    width: 2000,
    height: 2000,
    sizes: "(max-width: 640px) 42vw, 30vw",
    auraClass: "gem-aura-red",
    cursorShadowClass: "gem-cursor-red",
    shadowClass: "jewelry-shadow-red",
    floatClass: "jewelry-float",
    revealClass: "hero-reveal",
    imageWidthClass: "w-[92%]",
    wrapperClass:
      "order-2 flex w-full max-w-[min(42vw,24dvh,175px)] items-center justify-center sm:order-1 sm:max-w-[340px]",
    restingOffsetClass: "sm:translate-y-5",
    exitDrift: { x: -72, y: 24 },
    focusScale: { desktop: 1.24, mobile: 1.28 },
    gallery: DEFAULT_EDITORIAL_GALLERY,
    copy: {
      en: {
        category: "High Jewelry · Earrings",
        name: "Surya Ruby Drop Earrings",
        subtitle: "Pigeon-blood crimson rubies framed in luminous pavé diamonds",
        description:
          "Hand-set in solid 18K gold, each teardrop ruby is encircled by a micro-pavé diamond halo engineered to capture warm candlelight with every turn.",
        price: "IDR 48.500.000",
        specs: {
          purityLabel: "Gold Purity",
          purity: "18K Solid Gold (750)",
          gemstoneLabel: "Gemstones",
          gemstone: "2.40 ct Burmese Ruby & VVS1 Diamonds",
          weightLabel: "Weight",
          weight: "6.8 grams",
          referenceLabel: "Reference",
          reference: "SFG-ER-014",
        },
      },
      id: {
        category: "Perhiasan Tinggi · Anting",
        name: "Anting Tetes Rubi Surya",
        subtitle: "Rubi merah menyala berbingkai berlian pavé berkilau",
        description:
          "Dirangkai manual pada emas murni 18K, setiap rubi berbentuk tetesan dibingkai lingkaran berlian mikro-pavé yang memantulkan cahaya hangat di setiap gerak.",
        price: "Rp 48.500.000",
        specs: {
          purityLabel: "Kadar Emas",
          purity: "Emas Murni 18K (750)",
          gemstoneLabel: "Batu Mulia",
          gemstone: "2,40 ct Rubi Burma & Berlian VVS1",
          weightLabel: "Berat",
          weight: "6,8 gram",
          referenceLabel: "Referensi",
          reference: "SFG-ER-014",
        },
      },
    },
  },
  {
    id: "necklace",
    indexLabel: "02",
    src: "/assets/necklace.png",
    alt: "Emerald and diamond halo pendant necklace",
    width: 2200,
    height: 2200,
    sizes: "(max-width: 640px) 48vw, 34vw",
    auraClass: "gem-aura-green",
    cursorShadowClass: "gem-cursor-green",
    shadowClass: "jewelry-shadow-green",
    floatClass: "jewelry-float-slow",
    revealClass: "hero-reveal hero-reveal-delay-1",
    imageWidthClass: "w-[96%]",
    wrapperClass:
      "order-1 col-span-2 flex w-full max-w-[min(46vw,28dvh,200px)] items-center justify-center sm:order-2 sm:col-span-1 sm:max-w-[380px]",
    restingOffsetClass: "sm:-translate-y-5",
    exitDrift: { x: 0, y: -64 },
    focusScale: { desktop: 1.18, mobile: 1.16 },
    gallery: DEFAULT_EDITORIAL_GALLERY,
    copy: {
      en: {
        category: "High Jewelry · Necklace",
        name: "Zamrud Royale Pendant",
        subtitle: "Vivid Colombian emerald suspended from a diamond-lit chain",
        description:
          "A study in proportion and radiance. The cushion-cut emerald rests within an open-gallery diamond halo crafted to let natural light illuminate its deep garden hue.",
        price: "IDR 72.000.000",
        specs: {
          purityLabel: "Gold Purity",
          purity: "18K White & Yellow Gold (750)",
          gemstoneLabel: "Gemstones",
          gemstone: "3.10 ct Colombian Emerald & F-VVS Diamonds",
          weightLabel: "Weight",
          weight: "11.4 grams",
          referenceLabel: "Reference",
          reference: "SFG-NK-028",
        },
      },
      id: {
        category: "Perhiasan Tinggi · Kalung",
        name: "Liontin Zamrud Royale",
        subtitle: "Zamrud Kolombia berkilau pada rantai bertabur berlian",
        description:
          "Karya adiluhung penuh proporsi dan pesona. Zamrud potongan cushion bertengger dalam bingkai berlian galeri terbuka agar cahaya alami menerangi rona hijaunya.",
        price: "Rp 72.000.000",
        specs: {
          purityLabel: "Kadar Emas",
          purity: "Emas Putih & Kuning 18K (750)",
          gemstoneLabel: "Batu Mulia",
          gemstone: "3,10 ct Zamrud Kolombia & Berlian F-VVS",
          weightLabel: "Berat",
          weight: "11,4 gram",
          referenceLabel: "Referensi",
          reference: "SFG-NK-028",
        },
      },
    },
  },
  {
    id: "ring",
    indexLabel: "03",
    src: "/assets/ring.png",
    alt: "Diamond solitaire pavé ring",
    width: 713,
    height: 580,
    sizes: "(max-width: 640px) 38vw, 24vw",
    auraClass: "gem-aura-white",
    cursorShadowClass: "gem-cursor-white",
    shadowClass: "jewelry-shadow-white",
    floatClass: "jewelry-float-delayed",
    revealClass: "hero-reveal hero-reveal-delay-2",
    imageWidthClass: "w-[66%]",
    wrapperClass:
      "order-3 flex w-full max-w-[min(42vw,24dvh,175px)] items-center justify-center sm:order-3 sm:max-w-[340px]",
    restingOffsetClass: "sm:translate-y-5",
    exitDrift: { x: 72, y: 24 },
    focusScale: { desktop: 1.32, mobile: 1.32 },
    gallery: DEFAULT_EDITORIAL_GALLERY,
    copy: {
      en: {
        category: "High Jewelry · Ring",
        name: "Fajar Solitaire Pavé Ring",
        subtitle: "Brilliant-cut solitaire elevated over a sculptural pavé band",
        description:
          "Crafted to celebrate timeless devotion, the GIA-certified centerpiece is held by whisper-thin cathedral prongs that maximize brilliance from every angle.",
        price: "IDR 64.000.000",
        specs: {
          purityLabel: "Gold Purity",
          purity: "18K Platinum-Finish Gold (750)",
          gemstoneLabel: "Gemstones",
          gemstone: "1.52 ct GIA D-IF Solitaire & Pavé",
          weightLabel: "Weight",
          weight: "4.6 grams",
          referenceLabel: "Reference",
          reference: "SFG-RG-009",
        },
      },
      id: {
        category: "Perhiasan Tinggi · Cincin",
        name: "Cincin Solitaire Pavé Fajar",
        subtitle: "Berlian solitaire potongan brilian di atas lingkar pavé elegan",
        description:
          "Diciptakan untuk merayakan keabadian, berlian utama bersertifikat GIA disangga cakar katedral tipis yang memaksimalkan kilau dari segala sudut.",
        price: "Rp 64.000.000",
        specs: {
          purityLabel: "Kadar Emas",
          purity: "Emas 18K Lapis Platinum (750)",
          gemstoneLabel: "Batu Mulia",
          gemstone: "1,52 ct GIA D-IF Solitaire & Pavé",
          weightLabel: "Berat",
          weight: "4,6 gram",
          referenceLabel: "Referensi",
          reference: "SFG-RG-009",
        },
      },
    },
  },
];
