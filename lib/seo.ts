/** The live address of the site. Used by the sitemap, robots.txt and share images. */
export const siteUrl = "https://www.fullstackersmentorship.com";

/** Every public page, for the sitemap. Add new pages here. */
export const sitePages = [
  { path: "", priority: 1 },
  { path: "/program", priority: 0.9 },
  { path: "/career-paths", priority: 0.9 },
  { path: "/mentors", priority: 0.8 },
  { path: "/how-it-works", priority: 0.8 },
  { path: "/apply", priority: 0.9 },
  { path: "/faq", priority: 0.7 },
  { path: "/contact", priority: 0.6 },
  { path: "/code-of-conduct", priority: 0.4 },
  { path: "/privacy", priority: 0.3 },
];
