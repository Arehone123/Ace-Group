/**
 * Workshops and educational events shown on /events.
 *
 * Bootcamps are NOT listed here: they live on the bootcamp platform
 * (https://bootcamps.acetheacademia.org), which is the single source for
 * bootcamp dates, prices and registration.
 *
 * Only add an event once its details are confirmed. Do not list a past event
 * unless it actually took place. Shape of an entry:
 *
 * {
 *   slug: "uwc-ai-workshop-2026",        // unique, lowercase, hyphens
 *   title: "AI workshop for students",
 *   date: "2026-05-14",                  // ISO date (YYYY-MM-DD)
 *   place: "Online" | "Venue, City",
 *   summary: "One or two plain sentences on what happened or will happen.",
 *   photo: { src: "/photos/events/uwc-ai-workshop-2026.jpg", alt: "…", width: 1200, height: 800 }, // optional
 *   link: "https://…",                   // optional: registration or write-up
 * }
 */
export const events = {
  upcoming: [],
  past: [],
};
