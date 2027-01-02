import { pageFlags, ui } from "../content/site";

/**
 * Single source for the site's navigation, used by the header and footer.
 * A page whose flag is off keeps its route and its code but does not appear
 * in the navigation, so no link leads to a page with nothing on it.
 */
const allItems = [
  { to: "/", key: "home", on: true },
  { to: "/about", key: "about", on: true },
  { to: "/admissions", key: "admissions", on: true },
  { to: "/faculty", key: "faculty", on: pageFlags.faculty },
  { to: "/notices", key: "notices", on: pageFlags.notices },
  { to: "/events", key: "events", on: pageFlags.events },
  { to: "/achievements", key: "achievements", on: true },
  { to: "/gallery", key: "gallery", on: pageFlags.gallery },
  { to: "/contact", key: "contact", on: true },
] as const satisfies ReadonlyArray<{ to: string; key: keyof typeof ui.nav; on: boolean }>;

export const navItems = allItems.filter((item) => item.on);
