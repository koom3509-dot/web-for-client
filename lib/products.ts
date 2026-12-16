export type Localized = { en: string; ar: string };

export type Category = "laptops" | "desktops";
export type UseCase = "everyday" | "business" | "creator" | "gaming";
export type Brand = "Aurora" | "Vertex" | "Helix";
export type Badge = "bestseller" | "new" | "sale";

export type Product = {
  slug: string;
  name: string;
  brand: Brand;
  category: Category;
  useCase: UseCase;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  stock: number;
  image: string;
  badge?: Badge;
  tagline: Localized;
  description: Localized;
  highlights: Localized[];
  specs: {
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
    display: Localized;
    weight?: Localized;
    battery?: Localized;
    os: Localized;
  };
};

export const products: Product[] = [
  {
    slug: "aurora-air-13",
    name: "Aurora Air 13",
    brand: "Aurora",
    category: "laptops",
    useCase: "everyday",
    price: 1099,
    rating: 4.8,
    reviews: 412,
    stock: 24,
    image: "/products/aurora-air-13.jpg",
    badge: "bestseller",
    tagline: {
      en: "Featherlight, all-day laptop for work and travel",
      ar: "لابتوب خفيف للغاية يدوم طوال اليوم للعمل والسفر",
    },
    description: {
      en: "The Aurora Air 13 pairs a precision-milled aluminium body with a fast, efficient processor and a bright display. It wakes instantly, stays silent under load and lasts a full working day on a single charge.",
      ar: "يجمع أورورا إير 13 بين هيكل من الألمنيوم المصنّع بدقة ومعالج سريع وكفوء وشاشة ساطعة. يعمل فوراً، ويبقى هادئاً تحت الضغط، ويدوم يوم عمل كاملاً بشحنة واحدة.",
    },
    highlights: [
      { en: "Up to 18 hours of battery life", ar: "بطارية تدوم حتى 18 ساعة" },
      { en: "Fanless, completely silent design", ar: "تصميم بلا مروحة وهادئ تماماً" },
      { en: "Fast-charge: 50% in 30 minutes", ar: "شحن سريع: 50% خلال 30 دقيقة" },
    ],
    specs: {
      cpu: "Intel Core Ultra 5 125U",
      gpu: "Intel Graphics",
      ram: "16 GB",
      storage: "512 GB SSD",
      display: { en: '13.3" 2.5K IPS, 400 nits', ar: "13.3 بوصة 2.5K IPS، سطوع 400 شمعة" },
      weight: { en: "1.2 kg", ar: "1.2 كغ" },
      battery: { en: "Up to 18 h", ar: "حتى 18 ساعة" },
      os: { en: "Windows 11 Home", ar: "ويندوز 11 هوم" },
    },
  },
  {
    slug: "aurora-slim-14",
    name: "Aurora Slim 14 OLED",
    brand: "Aurora",
    category: "laptops",
    useCase: "creator",
    price: 1249,
    compareAt: 1399,
    rating: 4.7,
    reviews: 238,
    stock: 14,
    image: "/products/aurora-slim-14.jpg",
    badge: "sale",
    tagline: {
      en: "A razor-thin OLED laptop with stunning colour",
      ar: "لابتوب رفيع للغاية بشاشة OLED وألوان مذهلة",
    },
    description: {
      en: "A 2.8K OLED panel with deep blacks and 100% DCI-P3 colour makes photos, video and design work come alive. Thin bezels, a haptic trackpad and a 1 TB SSD make it a joy to carry and use.",
      ar: "شاشة OLED بدقة 2.8K مع أسود عميق وتغطية 100% لمساحة DCI-P3 تُحيي الصور والفيديو وأعمال التصميم. إطارات رفيعة ولوحة لمس حساسة ومساحة تخزين 1 تيرابايت تجعله ممتعاً في الحمل والاستخدام.",
    },
    highlights: [
      { en: "2.8K OLED, 100% DCI-P3, 120 Hz", ar: "شاشة OLED بدقة 2.8K وتغطية 100% DCI-P3 وتردد 120 هرتز" },
      { en: "1 TB fast NVMe storage", ar: "تخزين NVMe سريع بسعة 1 تيرابايت" },
      { en: "Wi-Fi 7 and Thunderbolt 4", ar: "واي فاي 7 ومنفذ ثندربولت 4" },
    ],
    specs: {
      cpu: "Intel Core Ultra 7 155H",
      gpu: "Intel Arc Graphics",
      ram: "16 GB",
      storage: "1 TB SSD",
      display: { en: '14" 2.8K OLED, 120 Hz', ar: "14 بوصة 2.8K OLED، 120 هرتز" },
      weight: { en: "1.3 kg", ar: "1.3 كغ" },
      battery: { en: "Up to 15 h", ar: "حتى 15 ساعة" },
      os: { en: "Windows 11 Home", ar: "ويندوز 11 هوم" },
    },
  },
  {
    slug: "vertex-pro-15",
    name: "Vertex Pro 15",
    brand: "Vertex",
    category: "laptops",
    useCase: "business",
    price: 949,
    rating: 4.5,
    reviews: 187,
    stock: 40,
    image: "/products/vertex-pro-15.jpg",
    tagline: {
      en: "Dependable business laptop with a full-size keyboard",
      ar: "لابتوب أعمال موثوق بلوحة مفاتيح كاملة الحجم",
    },
    description: {
      en: "Built for long days at the office, the Vertex Pro 15 offers a roomy 15.6-inch display, a comfortable backlit keyboard with number pad, and every port you need, including HDMI and Ethernet.",
      ar: "صُمم فيرتكس برو 15 لأيام العمل الطويلة، بشاشة واسعة 15.6 بوصة ولوحة مفاتيح مريحة مضاءة مع لوحة أرقام وكل المنافذ التي تحتاجها، بما في ذلك HDMI والإيثرنت.",
    },
    highlights: [
      { en: "Full-size backlit keyboard with number pad", ar: "لوحة مفاتيح كاملة مضاءة مع لوحة أرقام" },
      { en: "HDMI, Ethernet and USB-A built in", ar: "منافذ HDMI وإيثرنت وUSB-A مدمجة" },
      { en: "Fingerprint reader and webcam shutter", ar: "قارئ بصمة وغطاء للكاميرا" },
    ],
    specs: {
      cpu: "AMD Ryzen 5 7535U",
      gpu: "AMD Radeon Graphics",
      ram: "16 GB",
      storage: "512 GB SSD",
      display: { en: '15.6" Full HD IPS, anti-glare', ar: "15.6 بوصة Full HD IPS مضادة للانعكاس" },
      weight: { en: "1.7 kg", ar: "1.7 كغ" },
      battery: { en: "Up to 11 h", ar: "حتى 11 ساعة" },
      os: { en: "Windows 11 Pro", ar: "ويندوز 11 برو" },
    },
  },
  {
    slug: "vertex-studio-16",
    name: "Vertex Studio 16",
    brand: "Vertex",
    category: "laptops",
    useCase: "creator",
    price: 1899,
    rating: 4.9,
    reviews: 96,
    stock: 8,
    image: "/products/vertex-studio-16.jpg",
    badge: "new",
    tagline: {
      en: "Workstation power for editors, designers and 3D artists",
      ar: "قوة محطة عمل للمونتيرين والمصممين وفناني ثلاثي الأبعاد",
    },
    description: {
      en: "A 16-inch 4K display, a dedicated RTX graphics card and 32 GB of memory make the Vertex Studio 16 ready for 4K editing, rendering and heavy multitasking, with a cooling system that keeps performance steady.",
      ar: "شاشة 16 بوصة بدقة 4K وبطاقة رسومات RTX مخصصة وذاكرة 32 جيجابايت تجعل فيرتكس ستوديو 16 جاهزاً لمونتاج 4K والعرض ثلاثي الأبعاد وتعدد المهام الثقيل، مع نظام تبريد يحافظ على أداء ثابت.",
    },
    highlights: [
      { en: "4K display with 100% Adobe RGB", ar: "شاشة 4K بتغطية 100% Adobe RGB" },
      { en: "NVIDIA GeForce RTX 4060 graphics", ar: "بطاقة رسومات NVIDIA GeForce RTX 4060" },
      { en: "Dual-fan vapour chamber cooling", ar: "تبريد بغرفة بخارية ومروحتين" },
    ],
    specs: {
      cpu: "Intel Core Ultra 9 185H",
      gpu: "NVIDIA GeForce RTX 4060 8 GB",
      ram: "32 GB",
      storage: "1 TB SSD",
      display: { en: '16" 4K UHD+ IPS, 120 Hz', ar: "16 بوصة 4K UHD+ IPS، 120 هرتز" },
      weight: { en: "2.0 kg", ar: "2.0 كغ" },
      battery: { en: "Up to 9 h", ar: "حتى 9 ساعات" },
      os: { en: "Windows 11 Pro", ar: "ويندوز 11 برو" },
    },
  },
  {
    slug: "helix-book-13",
    name: "Helix Book 13",
    brand: "Helix",
    category: "laptops",
    useCase: "everyday",
    price: 699,
    compareAt: 799,
    rating: 4.4,
    reviews: 563,
    stock: 55,
    image: "/products/helix-book-13.jpg",
    badge: "sale",
    tagline: {
      en: "Smart, simple and affordable for students and families",
      ar: "عملي وبسيط وبسعر مناسب للطلاب والعائلات",
    },
    description: {
      en: "Everything you need for classes, browsing and streaming at a price that makes sense. The Helix Book 13 is quick to start, light in a backpack and covers a full school day on battery.",
      ar: "كل ما تحتاجه للدراسة والتصفح والبث بسعر مناسب. هيليكس بوك 13 سريع التشغيل وخفيف في الحقيبة ويكفي يوماً دراسياً كاملاً على البطارية.",
    },
    highlights: [
      { en: "Great value for everyday tasks", ar: "قيمة ممتازة للمهام اليومية" },
      { en: "Light enough to carry all day", ar: "خفيف بما يكفي لحمله طوال اليوم" },
      { en: "Includes 1 year of cloud storage", ar: "يتضمن سنة من التخزين السحابي" },
    ],
    specs: {
      cpu: "Intel Core i3-1315U",
      gpu: "Intel UHD Graphics",
      ram: "8 GB",
      storage: "256 GB SSD",
      display: { en: '13.3" Full HD IPS', ar: "13.3 بوصة Full HD IPS" },
      weight: { en: "1.3 kg", ar: "1.3 كغ" },
      battery: { en: "Up to 10 h", ar: "حتى 10 ساعات" },
      os: { en: "Windows 11 Home", ar: "ويندوز 11 هوم" },
    },
  },
  {
    slug: "helix-strike-16",
    name: "Helix Strike 16",
    brand: "Helix",
    category: "laptops",
    useCase: "gaming",
    price: 1599,
    rating: 4.7,
    reviews: 321,
    stock: 12,
    image: "/products/helix-strike-16.jpg",
    badge: "bestseller",
    tagline: {
      en: "165 Hz gaming laptop with RGB keyboard and RTX 4070",
      ar: "لابتوب ألعاب بتردد 165 هرتز ولوحة مفاتيح RGB وبطاقة RTX 4070",
    },
    description: {
      en: "Play the latest titles at high frame rates on a 165 Hz QHD display. The per-key RGB keyboard, RTX 4070 graphics and a thermal design tuned for long sessions make the Strike 16 a serious gaming machine.",
      ar: "العب أحدث الألعاب بمعدلات إطارات عالية على شاشة QHD بتردد 165 هرتز. لوحة مفاتيح RGB لكل مفتاح وبطاقة RTX 4070 وتصميم حراري مضبوط للجلسات الطويلة يجعل سترايك 16 جهاز ألعاب حقيقياً.",
    },
    highlights: [
      { en: "165 Hz QHD display with 3 ms response", ar: "شاشة QHD بتردد 165 هرتز واستجابة 3 مللي ثانية" },
      { en: "Per-key RGB mechanical-feel keyboard", ar: "لوحة مفاتيح RGB لكل مفتاح بإحساس ميكانيكي" },
      { en: "NVIDIA GeForce RTX 4070 with DLSS 3", ar: "NVIDIA GeForce RTX 4070 مع DLSS 3" },
    ],
    specs: {
      cpu: "AMD Ryzen 9 7940HX",
      gpu: "NVIDIA GeForce RTX 4070 8 GB",
      ram: "32 GB",
      storage: "1 TB SSD",
      display: { en: '16" QHD IPS, 165 Hz', ar: "16 بوصة QHD IPS، 165 هرتز" },
      weight: { en: "2.4 kg", ar: "2.4 كغ" },
      battery: { en: "Up to 7 h", ar: "حتى 7 ساعات" },
      os: { en: "Windows 11 Home", ar: "ويندوز 11 هوم" },
    },
  },
  {
    slug: "helix-rift-tower",
    name: "Helix Rift Tower",
    brand: "Helix",
    category: "desktops",
    useCase: "gaming",
    price: 2199,
    rating: 4.9,
    reviews: 144,
    stock: 6,
    image: "/products/helix-rift-tower.jpg",
    badge: "new",
    tagline: {
      en: "Liquid-cooled gaming tower with a tempered-glass case",
      ar: "برج ألعاب مبرّد بالسائل بهيكل من الزجاج المقسّى",
    },
    description: {
      en: "The Rift Tower is built for 4K gaming and streaming. A liquid-cooled processor, RTX 4080 graphics and a tool-free tempered-glass case with six RGB fans make it easy to upgrade and impossible to ignore.",
      ar: "صُمم ريفت تاور للألعاب والبث بدقة 4K. معالج مبرّد بالسائل وبطاقة RTX 4080 وهيكل زجاجي مقسّى سهل الفتح مع ست مراوح RGB يجعله سهل الترقية ولا يمكن تجاهله.",
    },
    highlights: [
      { en: "4K-ready NVIDIA GeForce RTX 4080", ar: "بطاقة NVIDIA GeForce RTX 4080 جاهزة لدقة 4K" },
      { en: "360 mm liquid CPU cooler", ar: "مبرّد سائل للمعالج بقياس 360 مم" },
      { en: "Tool-free case with easy upgrades", ar: "هيكل بلا أدوات لترقية سهلة" },
    ],
    specs: {
      cpu: "Intel Core i7-14700K",
      gpu: "NVIDIA GeForce RTX 4080 16 GB",
      ram: "32 GB DDR5",
      storage: "2 TB NVMe SSD",
      display: { en: "Monitor not included", ar: "الشاشة غير مرفقة" },
      os: { en: "Windows 11 Home", ar: "ويندوز 11 هوم" },
    },
  },
  {
    slug: "helix-arena",
    name: "Helix Arena Desktop + 27\" Monitor",
    brand: "Helix",
    category: "desktops",
    useCase: "gaming",
    price: 1999,
    compareAt: 2249,
    rating: 4.6,
    reviews: 119,
    stock: 9,
    image: "/products/helix-arena.jpg",
    badge: "sale",
    tagline: {
      en: "Complete gaming setup with a 240 Hz monitor included",
      ar: "تجهيزة ألعاب متكاملة مع شاشة 240 هرتز مرفقة",
    },
    description: {
      en: "Plug in and play. The Arena bundle combines a compact RTX 4070 Ti SUPER desktop with a 27-inch 240 Hz monitor, an RGB keyboard and a mouse, so you can start gaming the moment it arrives.",
      ar: "وصّل والعب. تجمع حزمة أرينا بين جهاز مكتبي مدمج بكرت RTX 4070 Ti SUPER وشاشة 27 بوصة بتردد 240 هرتز ولوحة مفاتيح RGB وفأرة، لتبدأ اللعب فور وصولها.",
    },
    highlights: [
      { en: "27\" QHD 240 Hz monitor included", ar: "شاشة QHD مقاس 27 بوصة بتردد 240 هرتز مرفقة" },
      { en: "RGB keyboard and mouse in the box", ar: "لوحة مفاتيح RGB وفأرة ضمن العلبة" },
      { en: "Compact tower with tool-free access", ar: "برج مدمج بفتح بلا أدوات" },
    ],
    specs: {
      cpu: "AMD Ryzen 7 7800X3D",
      gpu: "NVIDIA GeForce RTX 4070 Ti SUPER 16 GB",
      ram: "32 GB DDR5",
      storage: "1 TB NVMe SSD",
      display: { en: '27" QHD IPS, 240 Hz (included)', ar: "27 بوصة QHD IPS، 240 هرتز (مرفقة)" },
      os: { en: "Windows 11 Home", ar: "ويندوز 11 هوم" },
    },
  },
  {
    slug: "aurora-vision-27",
    name: "Aurora Vision 27 All-in-One",
    brand: "Aurora",
    category: "desktops",
    useCase: "business",
    price: 1399,
    rating: 4.6,
    reviews: 203,
    stock: 18,
    image: "/products/aurora-vision-27.jpg",
    tagline: {
      en: "One clean, quiet desktop with a 27-inch 4K screen",
      ar: "جهاز مكتبي واحد أنيق وهادئ بشاشة 4K مقاس 27 بوصة",
    },
    description: {
      en: "The Aurora Vision 27 puts a sharp 4K display, fast processor, speakers, webcam and microphone in a single, elegant stand. Fewer cables, more desk space and ready for video calls out of the box.",
      ar: "يجمع أورورا فيجن 27 شاشة 4K حادة ومعالجاً سريعاً ومكبرات صوت وكاميرا وميكروفوناً في قاعدة واحدة أنيقة. كابلات أقل ومساحة مكتب أكبر وجاهز لمكالمات الفيديو مباشرة.",
    },
    highlights: [
      { en: '27" 4K display with anti-glare coating', ar: "شاشة 4K مقاس 27 بوصة بطبقة مضادة للانعكاس" },
      { en: "1080p webcam, mic array and stereo speakers", ar: "كاميرا 1080p ومصفوفة ميكروفونات ومكبرات ستيريو" },
      { en: "Wireless keyboard and mouse included", ar: "لوحة مفاتيح وفأرة لاسلكيتان مرفقتان" },
    ],
    specs: {
      cpu: "Intel Core i7-13700H",
      gpu: "Intel Iris Xe Graphics",
      ram: "16 GB",
      storage: "1 TB SSD",
      display: { en: '27" 4K UHD IPS, anti-glare', ar: "27 بوصة 4K UHD IPS مضادة للانعكاس" },
      os: { en: "Windows 11 Pro", ar: "ويندوز 11 برو" },
    },
  },
];

export const MAX_CATALOG_PRICE = Math.ceil(Math.max(...products.map((p) => p.price)) / 100) * 100;
export const brands: Brand[] = ["Aurora", "Vertex", "Helix"];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelated(product: Product, count = 4) {
  return products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => {
      const score = (p: Product) =>
        (p.category === product.category ? 2 : 0) + (p.useCase === product.useCase ? 1 : 0);
      return score(b) - score(a);
    })
    .slice(0, count);
}
