export const profile = {
  name: "Omar Abo Mouslam",
  firstName: "Omar",
  role: "Software developer",
  location: "6th of October, Giza",
  email: "abomoslamomar@gmail.com",
  phoneDisplay: "0114 386 7815",
  phoneHref: "tel:+201143867815",
  whatsappNumber: "201143867815",
  // Add your profile URLs here; empty links are hidden.
  linkedin: "",
  github: "",
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${profile.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** The phrases the hero headline cycles through. */
export const heroWords = ["ERP systems", "online stores", "booking systems", "business websites"];

/** Example requests the message box types out, and the quick-pick chips under it. */
export const examplePrompts = [
  "An ERP system for accounting and stock",
  "Odoo setup for my company",
  "An online store with an admin dashboard",
  "A website for my company",
];

export const quickPicks = [
  { label: "Online store", text: "Hi Omar, I want an online store with an admin dashboard." },
  { label: "Company website", text: "Hi Omar, I need a website for my company." },
  { label: "ERP or Odoo setup", text: "Hi Omar, I need an ERP / Odoo setup for my company." },
  { label: "Fix or redesign my site", text: "Hi Omar, I want to redesign / improve my current website." },
];

export type Category = "Systems" | "Stores" | "Websites" | "Apps";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  category: Category;
  summary: string;
  features: string[];
  stack: string[];
  /** Linked in the dialog. For the "Websites" category it is linked on the card too. */
  liveUrl?: string;
  /** True when the screens are real screenshots, not drawings. */
  screenshots?: boolean;
};

export const projects: Project[] = [
  {
    id: "roma",
    name: "Roma Design House",
    tagline: "A website for an interior design and finishing company",
    category: "Websites",
    summary:
      "The website of Roma Design House, an interior design and finishing company in 6th of October. A 3D apartment builds itself as you scroll, a slider compares the 2D drawing with the 3D design, and visitors ask for a consultation through a form or WhatsApp.",
    features: [
      "Arabic and English, light and dark",
      "A 3D apartment that builds as you scroll",
      "Drag to compare the drawing and the design",
      "3D design galleries for homes and a commercial space",
      "Consultation requests by form or WhatsApp",
    ],
    // Read from the live site itself: response headers, CSS and the page's own scripts.
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Three.js"],
    liveUrl: "https://www.romadesignhouse.com",
    screenshots: true,
  },
  // Added at the owner's request; edit the wording to match the real projects.
  {
    id: "barber",
    name: "First Man Barber Shop",
    tagline: "A website for a barber shop, with online booking",
    category: "Websites",
    summary:
      "A website for First Man barber shop that shows the services and prices and lets customers book a chair online.",
    features: ["Services and prices", "Online booking", "Pick a barber and a time", "Works well on phones"],
    stack: [],
  },
  {
    id: "fmsystem",
    name: "First Man Salon System",
    tagline: "A management system for barber shops, in Arabic",
    category: "Systems",
    summary:
      "The system the First Man team uses to run the shop. Staff sign in with their own accounts, and the owner manages their access from the settings.",
    features: ["Staff accounts with sign-in", "Owner controls passwords from settings", "Arabic, right-to-left interface", "Works on phones and computers"],
    stack: ["Next.js"],
    liveUrl: "https://first-man-next.vercel.app/login",
    screenshots: true,
  },
  {
    id: "mobile",
    name: "Delivery Mobile App",
    tagline: "An iPhone and Android app built with React Native",
    category: "Apps",
    summary:
      "A phone app for ordering food and everyday items, with live order tracking. One React Native codebase runs on both iPhone and Android.",
    features: ["Browse shops and order", "Live order tracking", "Cart and checkout", "Order history and profile"],
    stack: ["React Native"],
  },
  {
    id: "erp",
    name: "ERP System",
    tagline: "Accounting, stock, sales and purchases in one system",
    category: "Systems",
    summary:
      "A business management system that brings accounting, inventory, sales and purchasing into one place, so every team works from the same numbers.",
    features: ["Accounting and invoices", "Inventory and stock movements", "Sales and purchase orders", "Reports for managers"],
    stack: [],
  },
  {
    id: "odoo",
    name: "Odoo Implementation",
    tagline: "Setting up Odoo to fit how the business runs",
    category: "Systems",
    summary:
      "Implementing Odoo for a business: choosing and configuring the right apps, setting up accounting, and moving the company's data in.",
    features: ["Accounting setup", "Inventory, sales and purchase apps", "Data import", "Configuration to match the workflow"],
    stack: ["Odoo"],
  },
  {
    id: "shop",
    name: "E-commerce App",
    tagline: "A full online store with accounts and admin",
    category: "Stores",
    summary:
      "A full online store with customer accounts, product management and an admin side, built front to back.",
    features: [
      "Secure login with JWT",
      "Admin and customer roles see different things",
      "Product images and media uploads",
      "Validated data on every form",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Mongoose", "Joi"],
  },
];

export type Role = {
  title: string;
  place: string;
  dates: string;
};

export const experience: Role[] = [
  {
    title: "Front-end developer",
    place: "Geomakani, Cairo",
    dates: "Mar 2024 – Apr 2025",
  },
  {
    title: "WordPress developer",
    place: "Vision22, Maadi",
    dates: "Aug 2023 – Oct 2023",
  },
  {
    title: "Full-stack developer (internship)",
    place: "Route Academy, Giza",
    dates: "Apr 2021 – Jun 2022",
  },
  {
    title: "Business degree",
    place: "Ain Shams University, Cairo",
    dates: "2020 – 2024",
  },
];

export type ToolKind = "Frontend" | "Mobile" | "Backend" | "Database" | "Workflow";

export const tools: { name: string; kind: ToolKind; use: string }[] = [
  { name: "React", kind: "Frontend", use: "Interfaces" },
  { name: "Next.js", kind: "Frontend", use: "Fast websites" },
  { name: "TypeScript", kind: "Frontend", use: "Safer code" },
  { name: "JavaScript", kind: "Frontend", use: "The web's language" },
  { name: "HTML & CSS", kind: "Frontend", use: "Page structure" },
  { name: "Tailwind CSS", kind: "Frontend", use: "Styling" },
  { name: "MUI", kind: "Frontend", use: "Ready components" },
  { name: "shadcn/ui", kind: "Frontend", use: "Ready components" },
  { name: "React Native", kind: "Mobile", use: "Phone apps" },
  { name: "Node.js", kind: "Backend", use: "Servers" },
  { name: "Express", kind: "Backend", use: "APIs" },
  { name: "MongoDB", kind: "Database", use: "Flexible data" },
  { name: "MySQL", kind: "Database", use: "Business data" },
  { name: "PostgreSQL", kind: "Database", use: "Business data" },
  { name: "Supabase", kind: "Database", use: "Auth and live data" },
  { name: "Postman", kind: "Workflow", use: "API testing" },
  { name: "Git & GitHub", kind: "Workflow", use: "Version control" },
];
