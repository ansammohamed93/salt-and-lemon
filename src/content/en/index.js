// Every word of the English site, in one file.
import { BRAND } from "../brand.js";

export const copy = {
  meta: {
    title: `${BRAND.en} — Burgers & Wood Oven`,
    description: "Burgers and pizza from a wood-fired oven, Alexandria.",
  },

  common: {
    name: BRAND.en,
    suffix: "Burgers & Wood Oven",
    langLabel: "العربية",
    themeToDark: "Dark mode",
    themeToLight: "Light mode",
    menu: "Menu",
    close: "Close",
    order: "Order",
    more: "Full menu",
    loading: "Loading the menu…",
    live: "Live menu",
    saved: "Saved menu",
    currency: "EGP",
    skip: "Skip to content",
  },

  nav: { home: "Home", menu: "Menu", story: "Story", reviews: "Reviews", visit: "Visit" },

  hero: {
    kicker: "Alexandria · Wood oven",
    title: BRAND.en,
    line: "Burgers and pizza, straight from the oven.",
    cta: "The menu",
    ctaSecond: "Order now",
    shots: ["Burger on the grill", "Hot wings", "Margherita from the oven"],
    scroll: "Scroll",
  },

  ticker: ["Burgers", "Pizza", "Wood oven", "Alexandria", "Open till 2"],

  menu: {
    eyebrow: "The menu",
    title: "Out of the oven",
    note: "Part of the menu. The rest is on the menu page.",
  },

  signature: {
    eyebrow: "Chef's plate",
    title: "The burger we talk about",
    line: "Beef on the grill, cheese melting, bread baked in the same oven.",
    ingredients: "Ingredients",
    open: "Open the dish",
  },

  rail: { eyebrow: "The whole menu", title: "Scroll through it", hint: "Keep going" },

  oven: { line: "480°C.", sub: "Ninety seconds, that's it." },

  mosaic: { line: "Everything happens here." },

  story: {
    eyebrow: "Story",
    title: "One oven, one table.",
    line: "We knead before sunrise and cook over wood. Nothing gets reheated.",
    more: "Read the story",
  },

  reviews: {
    eyebrow: "Reviews",
    title: "People come back.",
    items: [
      { text: "The best burger I've had in Alexandria. The bread alone is worth it.", name: "Mariam", role: "Guest" },
      { text: "Pizza arrived hot, the crust was crisp. We ordered again.", name: "Ahmed", role: "Guest" },
      { text: "Quiet room, fast service. It's our regular now.", name: "Salma", role: "Guest" },
    ],
  },

  visit: {
    eyebrow: "Visit",
    title: "Come by.",
    addressLabel: "Address",
    hoursLabel: "Hours",
    contactLabel: "Talk to us",
  },

  order: { title: "Hungry?", line: "Order on WhatsApp, we deliver it hot.", cta: "Order on WhatsApp" },

  footer: {
    blurb: "Burgers and pizza from a wood-fired oven.",
    linksTitle: "Site",
    contactTitle: "Contact",
    hoursTitle: "Hours",
    rights: "All rights reserved.",
  },

  dish: {
    ingredients: "Ingredients",
    method: "Method",
    minutes: "min",
    serves: "Serves",
    area: "Kitchen",
    order: "Order this dish",
    back: "Menu",
    related: "More from this section",
    source: "Dish data and photography from TheMealDB",
    notFound: "That dish is not on the menu right now.",
  },

  menuPage: {
    title: "The menu",
    line: "What's coming out of the oven today.",
    all: "All",
    sections: {
      burgers: "Burgers",
      pizza: "Pizza",
      sandwiches: "Sandwiches & wraps",
      sides: "Sides",
      sweets: "Sweets",
    },
    count: "dishes",
  },
};
