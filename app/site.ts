// Edit the values below. Everything on the site reads from this one file.
// Items marked TODO must match your Play Console listing and Data safety form.

export const SITE = {
  appName: "BA Sales",
  packageName: "com.sales.ba",

  // TODO: use the developer name exactly as it appears on your Play Store listing.
  companyName: "mobileapps112299",

  // TODO: an inbox you actually check. Google may test it.
  supportEmail: "support@yourcompany.com",

  // TODO: how long you take to delete an account after a request.
  deletionWindowDays: 30,

  // TODO: how long sales and attendance records are kept after deletion.
  retentionYears: 5,

  // Set to true once the app has a "Delete account" option in Profile.
  inAppDeletion: false,

  // TODO: say who receives the data (hosting provider, BA management, etc.)
  dataSharing:
    "Your data is available to authorised BA management and administrators, and to the service providers that host the app and supply its maps.",

  // Set to true only after confirming the app sends all data over HTTPS.
  encryptedInTransit: false,

  lastUpdated: "December 26, 2026",
  copyrightYear: 2026,
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.sales.ba",
} as const;
