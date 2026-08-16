// ============================================================
// NOMAD CAFE — CENTRALIZED BUSINESS DATA
// Every real-world fact used across the site lives here.
// Update this file when the client provides new information —
// components should never hard-code business details directly.
// ============================================================

export const business = {
  name: "Nomad Cafe",
  shortTagline: "Best Cafe in Jodhpur",
  tagline: "Brewing simplicity | Pouring quality",
  phoneDisplay: "099504 56057",
  phoneTel: "+919950456057",
  address: {
    line1: "4, MBM College Gate",
    line2: "Ratanada, Jodhpur, Rajasthan 342001",
    landmark: "Opposite MBM College, Ratanada, Jodhpur",
    // Compact form used where space is tight (e.g. hero strip)
    shortLandmark: "Opposite MBM College · Ratanada",
  },
  hours: {
    days: "Every day",
    time: "11:00 AM – 1:00 AM",
    // Shorter form used where space is tight (e.g. hero strip)
    shortTime: "11 AM – 1 AM",
  },
  rating: {
    value: 4.8,
    count: "161+",
    source: "Google",
  },
  pricing: {
    perPerson: "₹200–₹400",
    forTwo: "₹450",
    note: "Approximate, according to Google",
  },
  social: {
    instagram: "https://www.instagram.com/nomadcafe.jodhpur/",
    instagramHandle: "@nomadcafe.jodhpur",
  },
  links: {
    // Swiggy Dineout reservation page
    reservation:
      "https://www.swiggy.com/restaurants/nomad-cafe-ratanada-koramangala-jodhpur-1317784/dineout?is_retargeting=true&media_source=GoogleReserve&utm_campaign=GoogleMap&utm_source=GoogleReserve",
    // Configurable Google Maps directions link — replace place ID when verified
    directions:
      "https://www.google.com/maps/search/?api=1&query=Nomad+Cafe+MBM+College+Gate+Ratanada+Jodhpur",
    // Configurable Google Business Profile link for reviews
    googleReviews:
      "https://www.google.com/search?q=Nomad+Cafe+Ratanada+Jodhpur+reviews",
  },
  // WhatsApp is not yet verified as an official business channel.
  // Flip this to true once confirmed, and the floating action bar
  // will automatically include a WhatsApp button.
  whatsappVerified: false,
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#location" },
];

// ------------------------------------------------------------
// Menu — categories: "food" | "coffee" | "shakes" | "tea"
// No prices are shown because verified pricing per item was not
// provided by the client. Add a `price` field per item once the
// real menu pricing is confirmed, and the UI will display it.
// ------------------------------------------------------------
export const menuCategories = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "coffee", label: "Coffee" },
  { id: "shakes", label: "Shakes" },
  { id: "tea", label: "Tea" },
];

// No descriptions are included by design — ingredients and prep
// details were not verified by the client, so the menu lists items
// by name only (plus category) rather than implying unconfirmed facts.
export const menuItems = [
  { id: "turkish-garlic-bread", name: "Turkish Garlic Bread", category: "food" },
  { id: "alfredo-pasta", name: "Alfredo Pasta", category: "food" },
  { id: "aglio-olio", name: "Aglio Olio", category: "food" },
  { id: "hakka-noodles", name: "Hakka Noodles", category: "food" },
  { id: "schezwan-maggi", name: "Schezwan Maggi", category: "food" },
  { id: "premium-coffee", name: "Premium Coffee", category: "coffee" },
  { id: "shakes", name: "Shakes", category: "shakes" },
  { id: "tea", name: "Tea", category: "tea" },
];

// ------------------------------------------------------------
// Experience feature themes — editorial, not a generic icon grid
// ------------------------------------------------------------
export const experienceFeatures = [
  {
    id: "rooftop",
    title: "Rooftop Ambience",
    description: "Open sky over Ratanada, with the city as your backdrop.",
  },
  {
    id: "coffee",
    title: "Premium Coffee",
    description: "Coffee made for tables that don't want to be rushed.",
  },
  {
    id: "music",
    title: "Music & Open Mics",
    description: "The rooftop turns into a stage on select nights.",
  },
  {
    id: "late-night",
    title: "Late-Night Hangouts",
    description: "Open till 1 AM, for the nights that aren't ready to end.",
  },
  {
    id: "food",
    title: "Comfort Food",
    description: "Familiar favourites — pasta, noodles, garlic bread.",
  },
];

// ------------------------------------------------------------
// Gallery — temporary stock photography standing in for real
// Nomad Cafe photographs. Alt text describes what each image
// visually shows, not a claim that it depicts the business.
// Swap `src` for verified Nomad Cafe photography when available;
// component logic does not need to change.
// ------------------------------------------------------------
export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop",
    alt: "Rooftop cafe seating lit by string lights at dusk",
    span: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=1200&auto=format&fit=crop",
    alt: "Coffee being poured at a cafe counter",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1200&auto=format&fit=crop",
    alt: "Friends gathered around a table at a rooftop cafe",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1200&auto=format&fit=crop",
    alt: "Plate of pasta on a wooden cafe table",
    span: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop",
    alt: "Warm cafe interior in the evening",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?q=80&w=1200&auto=format&fit=crop",
    alt: "Iced coffee shake on a rooftop table",
    span: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    alt: "Musician performing at an open mic night",
    span: "normal",
  },
  {
    src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
    alt: "City skyline view from a rooftop cafe at night",
    span: "wide",
  },
];
