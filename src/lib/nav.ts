import { ui } from "../content/site";

/** Single source for the site's navigation, used by the header and footer. */
export const navItems = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/admissions", key: "admissions" },
  { to: "/faculty", key: "faculty" },
  { to: "/notices", key: "notices" },
  { to: "/achievements", key: "achievements" },
  { to: "/gallery", key: "gallery" },
  { to: "/contact", key: "contact" },
] as const satisfies ReadonlyArray<{ to: string; key: keyof typeof ui.nav }>;
