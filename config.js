const SITE = {
  name: "Elegance Goldsmith",
  tagline: "Fine jewelry, goldsmithing and timeless craft",
  logoImage: "",

  theme: {
    primary: "#111111",
    primaryDark: "#050505",
    primaryDeep: "#1a1a1a",
    primaryBright: "#333333",
    secondary: "#cfcfcf",
    background: "#f5f5f2",
    surface: "#ffffff",
    text: "#111111",
    muted: "#686868"
  },

  fonts: {
    heading: "Cormorant Garamond",
    body: "Manrope",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Manrope:wght@400;500;600&display=swap"
  },

  phone: "",
  address: ["10920 97 Street NW", "Edmonton, Alberta  T5H 2N2"],

  hours: [
    { days: "Monday – Wednesday", time: "Closed" },
    { days: "Thursday – Friday", time: "9:30 AM – 5:30 PM" },
    { days: "Saturday", time: "Closed" },
    { days: "Sunday", time: "9:30 AM – 5:30 PM" }
  ],

  links: {
    skipTheDishes: "",
    doorDash: "",
    maps: "https://maps.app.goo.gl/aNnzvUFdg7rkothM8"
  },
  mapEmbedUrl: "https://www.google.com/maps?q=53.555837,-113.491315&z=17&output=embed",

  hero: {
    eyebrow: "Edmonton Goldsmith",
    line1: "Elegance",
    line2: "in every detail.",
    text: "Fine jewelry, thoughtful design and expert goldsmithing in downtown Edmonton.",
    image: "images/ringrepair.avif"
  },

  offers: {
    eyebrow: "The collection",
    title: "Made for moments",
    subtitle: "Discover distinctive jewelry and personal service, guided by craftsmanship.",
    items: [
      { icon: "01", title: "Fine Jewelry", text: "Elegant pieces selected for lasting beauty and everyday distinction.", image: "images/happycouple.jpg" },
      { icon: "02", title: "Custom Design", text: "Create a personal piece shaped around your story and individual style.", image: "images/design.jpg" },
      { icon: "03", title: "Goldsmithing", text: "Expert care, restoration and repair with close attention to every detail.", image: "images/ringrepair.avif" },
      { icon: "04", title: "Special Requests", text: "Personal guidance for meaningful gifts and treasured occasions.", image: "images/imageGuy.jpg" }
    ]
  },

  about: {
    eyebrow: "About the atelier",
    title: "A quieter approach to luxury",
    paragraphs: [
      "Elegance Goldsmith brings fine jewelry and skilled craftsmanship together in Edmonton's Central Core.",
      "From selecting a special piece to creating something entirely your own, every detail is handled with discretion, care and an enduring sense of elegance."
    ],
    image: "images/ringrepair.avif"
  }
};

if (typeof document !== "undefined" && SITE.theme) {
  const theme = SITE.theme;
  const root = document.documentElement;
  root.style.setProperty("--red-900", theme.primaryDark);
  root.style.setProperty("--red-800", theme.primaryDeep);
  root.style.setProperty("--red-700", theme.primary);
  root.style.setProperty("--red-600", theme.primaryBright);
  root.style.setProperty("--yellow", theme.secondary);
  root.style.setProperty("--cream", theme.background);
  root.style.setProperty("--surface", theme.surface);
  root.style.setProperty("--ink", theme.text);
  root.style.setProperty("--muted", theme.muted);
}
