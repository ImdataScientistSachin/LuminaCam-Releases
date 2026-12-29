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
  // Leave empty for a 100% Free-Only launch; add links anytime later to activate voluntary contributions.
  // India: create a free Razorpay Payment Page under brand name "LuminaCam" with a custom INR amount field.
  // International: create a free Polar (polar.sh) or Gumroad Pay What You Want page or GitHub Sponsors.
  support: {
    razorpayPageUrl: "",
    polarUrl: "",
    gumroadPwywUrl: "",
    githubSponsorsUrl: "",
  },
};
