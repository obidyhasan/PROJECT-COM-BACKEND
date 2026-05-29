// =============================================================
// store.config.ts — SRD Section 8.1
// Per-store brand, theme, SEO, feature flags, and homepage sections.
// This file CAN be changed per niche deployment (SRD Section 6.1).
// DO NOT store secrets here — use .env for credentials.
// =============================================================

export const storeConfig = {
  // ----------------------------------------------------------
  // Brand Identity
  // ----------------------------------------------------------
  storeName: "GadgetBD",
  tagline: "Premium Gadgets, Delivered Fast",
  storeEmail: "hello@gadgetbd.com",
  supportPhone: "+8801XXXXXXXXX",
  address: "Dhaka, Bangladesh",
  logoUrl: "/assets/logo.svg",
  faviconUrl: "/assets/favicon.ico",
  ogImageUrl: "/assets/og-image.jpg",

  // ----------------------------------------------------------
  // Theme  (SRD Section 6.2 — only extend brand.* slots)
  // ----------------------------------------------------------
  theme: {
    primaryColor: "#FF6B00",
    primaryColorDark: "#CC5500",
    secondaryColor: "#1A1A2E",
    accentColor: "#FFD700",
    fontHeading: "Syne",
    fontBody: "DM Sans",
  },

  // ----------------------------------------------------------
  // SEO
  // ----------------------------------------------------------
  seo: {
    metaTitleTemplate: "%s | GadgetBD",
    defaultMetaDescription: "Best gadgets at the best prices in Bangladesh",
    twitterHandle: "@gadgetbd",
  },

  // ----------------------------------------------------------
  // Feature Flags  (SRD Section 7)
  // Flags default to false in the template — stores must opt in.
  // Changing a flag requires a redeploy.
  // ----------------------------------------------------------
  features: {
    // Commerce
    guestCheckout: true,
    wishlist: true,
    productReviews: false,           // display only — deferred to Phase 5
    productReviewSubmission: false,  // customer posting — deferred
    flashSale: true,
    couponCodes: true,
    compareProducts: false,          // post-V1
    loyaltyPoints: false,            // deferred

    // Payments
    codPayment: true,
    bkashPayment: true,
    sslcommerzPayment: true,
    nagadPayment: false,             // deferred (Phase 8)

    // Couriers
    steadfastCourier: true,
    pathaoCourier: true,
    redxCourier: true,
    paperflyCourier: false,          // deferred (Phase 8)
    ecourierCourier: false,          // deferred (Phase 8)
    courierAutoAssign: true,

    // Admin
    fraudCheck: true,
    incompleteOrderCapture: true,
    bulkCourierBooking: true,

    // Marketing
    metaPixel: true,
    metaCapi: true,
    ga4: true,

    // Niche-specific (medicine store only)
    prescriptionGating: false,       // deferred (Phase 9)
    expiryTracking: false,           // deferred (Phase 8)
  },

  // ----------------------------------------------------------
  // Homepage Sections  (SRD Section 8.1)
  // Order determines render order on the homepage.
  // ----------------------------------------------------------
  homepageSections: [
    "hero",
    "announcement",
    "flash-sale",
    "featured-categories",
    "new-arrivals",
    "best-sellers",
    "trust-badges",
    "testimonials",
  ] as const,
} as const;

export type StoreConfig = typeof storeConfig;
export type FeatureFlags = typeof storeConfig.features;
export type HomepageSection = typeof storeConfig.homepageSections[number];
