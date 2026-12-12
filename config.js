/* =====================================================================
   config.js  -  ALL editable content for the website lives here.
   Change text, links, hours and image paths below. No other file needs
   to be touched for everyday updates.

   Images: put files in the /images folder and set the path, e.g.
   image: "images/hero.jpg". Leave "" to show an empty placeholder box.
   ===================================================================== */
const SITE = {
  name: "Lucky 7 Food Store",
  tagline: "Downtown Edmonton convenience and everyday essentials",
  logoImage: "images/icon.jpg",                                   // e.g. "images/logo.png"

  theme: {
    primary: "#c40a1a",
    primaryDark: "#c40a1a",
    primaryDeep: "#c40a1a",
    primaryBright: "#c40a1a",
    secondary: "#2b2b2b",
    background: "#f6f1ee",
    surface: "#ffffff",
    text: "#3a0b0e",
    muted: "#6d4f50"
  },

  phone: "(780) 425-8097",
  address: ["1051 92 Street NW", "Edmonton, Alberta  T5H 0J5"],

  hours: [
    { days: "Monday – Sunday", time: "Call for today's hours" },
  ],

  links: {
    skipTheDishes: "",
    doorDash: "",
    maps: "https://maps.app.goo.gl/YL8t8xPcdDUwHWTg9",
  },
  // Optional: Google Maps "Embed a map" URL (the src="..." of the iframe code).
  // Leave "" to show an empty map box.
  mapEmbedUrl: "https://www.google.com/maps?q=53.551088,-113.4772681&z=17&output=embed",

  hero: {
    eyebrow: "Your downtown Edmonton convenience store",
    line1: "Lucky 7.",
    line2: "Everyday Essentials.",
    text: "Snacks, drinks and everyday convenience items in the heart of Edmonton's downtown neighbourhood.",
    image: "images/hero-image.jpg",                                     // chef + chicken photo, e.g. "images/hero.jpg"
  },

  offers: {
    eyebrow: "What we offer",
    title: "One Convenient Downtown Stop",
    subtitle: "Quick essentials, snacks and household items for life in central Edmonton.",
    items: [
      { icon: "💰", title: "ATM",       text: "Convenient on-site ATM access for quick cash withdrawals.",       image: "images/atm.jpg" },
      { icon: "🛒", title: "Everyday Essentials",   text: "Convenience items for quick stops at home or on the go.",      image: "images/convenienceStore.jpg" },
      { icon: "🧼", title: "Household Needs",       text: "Useful household basics and everyday personal necessities.",   image: "images/households.jpg" },
      { icon: "🎟️", title: "Hair Products", text: "A friendly neighbourhood stop in Edmonton's downtown area.",  image: "images/hairproduct.jpg" },
    ],
  },

  about: {
    eyebrow: "About our store",
    title: "Lucky 7 in Downtown Edmonton",
    paragraphs: [
      "Lucky 7 Food Store is a convenient downtown Edmonton shop for snacks, drinks and everyday essentials. Located on 92 Street NW in the Central Core, we make quick neighbourhood stops simple.",
      "Whether you are heading to or from work, exploring the area or just need a few essentials, stop by Lucky 7 for friendly, practical convenience close to home.",
    ],
    image: "images/hero-image.jpg",                                     // store interior photo
  },
};

// Apply the config theme before styles.css and the DOM are loaded.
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
