// src/config.js

const px = (path) =>
  `https://images.pexels.com/photos/${path}?auto=compress&cs=tinysrgb&w=1600`

export const config = {
  site: {
    name: "Oli's Coffee Co.",
    tagline: "Coffee, elevated.",
    description:
      "A refined specialty coffee house above the city, in the heart of Addis Ababa.",
    currency: "ETB",
    priceRange: "ETB 500–1,000 per person",
    rating: { score: 4.9, count: 18 },
  },

  contact: {
    address: "Dej. Jote St, Addis Ababa",
  plusCode: "2QJ4+M2P",
  phone: "",
  whatsapp: "",
  email: "",
  instagram: "",
    mapsUrl: "https://maps.google.com/?q=Oli's+Coffee+Co+Addis+Ababa",
  },

  hours: [
    { days: "Monday – Sunday", time: "Opens daily · Closes 8 PM" },
  ],

  nav: [
    { label: "Home", to: "/" },
    { label: "Menu", to: "/menu" },
    { label: "Our Story", to: "/story" },
    { label: "Gallery", to: "/gallery" },
    { label: "Reserve", to: "/reserve" },
  ],

  // Local files in /public/images. Missing files fall back to a gradient.
  images: {
  // Cozy café interior with natural light
  hero: px("34673923/pexels-photo-34673923/free-photo-of-cozy-cafe-interior-with-natural-light.jpeg"),
  // Modern interior, warm lighting
  interior: px("17578060/pexels-photo-17578060/free-photo-of-interior-of-restaurant.jpeg"),
  // Latte art
  latte: px("32245556/pexels-photo-32245556.jpeg"),
  // Gourmet cookies and pastries
  pastry: px("32084514/pexels-photo-32084514/free-photo-of-assorted-gourmet-cookies-with-toppings.jpeg"),
  // Sunlit café with large windows
  view: px("4450334/pexels-photo-4450334.jpeg"),
  // Barista making pour-over in a modern café
  barista: px("2159132/pexels-photo-2159132.jpeg"),
  gallery: [
    px("2159108/pexels-photo-2159108.jpeg"),                     // barista brewing
    px("5923458/pexels-photo-5923458.jpeg"),                     // bright restaurant interior
    px("32099670/pexels-photo-32099670/free-photo-of-delicious-pistachio-cookie-with-fresh-raspberries.jpeg"),
    px("32084630/pexels-photo-32084630/free-photo-of-elegant-creme-brulee-dessert-presentation.jpeg"),
    px("19723763/pexels-photo-19723763/free-photo-of-pouring-coffee-in-glass.jpeg"),
    px("4450327/pexels-photo-4450327.jpeg"),                     // sunlit café seating
  ],
},

  sections: {
    hero: {
      eyebrow: "Addis Ababa · Specialty Coffee",
      title: "Coffee, elevated.",
      subtitle: "Rare Ethiopian origins, poured slowly, in a room worth lingering in.",
      cta: { label: "Reserve a table", to: "/reserve" },
      ctaSecondary: { label: "View the menu", to: "/menu" },
    },
    marquee: ["Single Origin", "Hand Poured", "Small Batch", "Freshly Baked", "Ethiopian Heritage"],
    about: {
      title: "A quieter kind of coffee house",
      body: "Oli's Coffee Co. is built around patience: carefully sourced beans, precise brewing and a space with panoramic views of the city.",
      stats: [
  { value: 4.9, decimals: 1, suffix: "", label: "Guest rating" },
  { value: 100, decimals: 0, suffix: "%", label: "Ethiopian beans" },
  { value: 8, decimals: 0, suffix: " PM", label: "Open until" },
],
    },
    signature: { title: "Signature pours", subtitle: "Crafted slowly, served beautifully." },
    origins: {
      title: "From highland to cup",
      steps: [
        { title: "Sourced", text: "Direct from selected Ethiopian growers." },
        { title: "Roasted", text: "Small batches, roasted for clarity and sweetness." },
        { title: "Brewed", text: "Every cup measured, timed and tasted." },
        { title: "Served", text: "Unhurried, with something fresh from the oven." },
      ],
    },
    experience: {
      title: "The room",
      text: "Floor-to-ceiling windows, warm wood and soft light over the city skyline.",
    },
    reserve: {
      title: "Private tastings & reservations",
      text: "Celebrations, quiet meetings or a guided coffee tasting. Tell us the occasion.",
    },
    testimonials: [
      { name: "Guest review", text: "Beautiful space and the best pastries in town." },
      { name: "Guest review", text: "Worth every birr. The view alone is a reason to come." },
      { name: "Guest review", text: "Calm, elegant and genuinely excellent coffee." },
    ],
    newsletter: { title: "Be first to know", text: "New origins, seasonal menus and private events." },
  },

  menu: {
    categories: ["Coffee", "Signature", "Pastry", "Brunch"],
    items: [
      { id: "m1", category: "Coffee", name: "Single Origin Pour-Over", description: "Rotating Ethiopian lot, hand poured.", price: 320, image: "latte", featured: true },
      { id: "m2", category: "Coffee", name: "Flat White", description: "Double ristretto, silky milk.", price: 260, image: "latte", featured: false },
      { id: "m3", category: "Signature", name: "Oli's Spiced Latte", description: "House spice blend, honey, espresso.", price: 340, image: "latte", featured: true },
      { id: "m4", category: "Pastry", name: "Blueberry Muffin", description: "Baked fresh every morning.", price: 240, image: "pastry", featured: true },
      { id: "m5", category: "Pastry", name: "Almond Crumble Cake", description: "Toasted almond, brown butter.", price: 380, image: "pastry", featured: false },
      { id: "m6", category: "Brunch", name: "Garden Brunch Plate", description: "Seasonal vegetables, eggs, sourdough.", price: 620, image: "pastry", featured: false },
    ],
  },
}