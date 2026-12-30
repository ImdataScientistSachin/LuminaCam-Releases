/**
 * LuminaCam Download Website Configuration
 * Public frontend uses brand identity only (no personal email, phone, or personal UPI exposed).
 */
window.LUMINACAM_SITE = {
  brandName: "LuminaCam",
  brandOrg: "LuminaCam Project",
  version: "0.1.0",
  installerFile: "LuminaCam-Setup-x64.exe",
  installerSizeMb: "96.4 MB",
  sha256: "536f4f590aba52b553d6a90f5a87018fbfe3c797f764a25a4e9d0093d0da899b",

  // Public distribution-only GitHub repository slug (hosts website & compiled Releases — zero source code).
  githubRepo: "ImdataScientistSachin/LuminaCam-Releases",

  // Optional custom direct download URL (leave empty to auto-link GitHub Releases latest).
  directDownloadUrl: "",

  // Optional real webcam Before/After image URLs (leave empty to use the 60 FPS live optical simulation).
  beforeImageUrl: "",
  afterImageUrl: "",

  // Pay What You Want checkout links (brand-safe: keeps personal banking details private).
  // Leave empty for a 100% Free-Only launch; paste your Razorpay and/or Polar links anytime.
  // India (INR): Razorpay Payment Page ("Customer Decides Amount" under brand name "LuminaCam").
  // Global (USD): Polar (polar.sh) Custom-price Checkout Link (auto pre-fills $5 / $15 via ?amount=).
  support: {
    razorpayPageUrl: "",
    razorpayCoffeeUrl: "",
    razorpaySupporterUrl: "",
    polarUrl: "https://buy.polar.sh/polar_cl_O6rcEKvzt5xMnbDtP1VqtlQik5vief4za2InN1qJEtp",
    gumroadPwywUrl: "",
    githubSponsorsUrl: "",
  },
};
