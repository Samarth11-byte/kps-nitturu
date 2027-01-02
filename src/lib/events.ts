/**
 * Events, and the seam where the school's login service plugs in.
 *
 * Today there are two implementations:
 *  - `notConnected`: what ships. Nothing is stored, nobody can sign in. The
 *    Events page shows its empty state and the sign-in page says so plainly.
 *  - `demo`: only compiled in when the build is made with VITE_ADMIN_DEMO=1,
 *    used for screenshots and for trying the flow in a browser. Everything it
 *    saves lives in this browser's localStorage and never leaves the device.
 *
 * When the school's account exists, a Supabase implementation takes the place
 * of `notConnected` here and nothing on the pages changes. The table, the
 * policies and the photo bucket it needs are written out in docs/admin-backend.md.
 */

export type SchoolEvent = {
  id: string;
  /** The name as the teacher typed it, in whichever language they used. */
  name: string;
  /** YYYY-MM-DD. */
  date: string;
  /** Public URL of the photo. */
  photo: string;
  createdAt: string;
  createdBy?: string;
};

export type Session = { email: string };

export type SignInError = "wrong-credentials" | "generic";
export type AddError = "photo-type" | "photo-size" | "generic";

export type EventsBackend = {
  /** A real service is connected. */
  configured: boolean;
  /** A throwaway browser-only copy, for trying the flow. */
  demo: boolean;
  session: () => Promise<Session | null>;
  signIn: (email: string, password: string) => Promise<Session>;
  signOut: () => Promise<void>;
  list: () => Promise<SchoolEvent[]>;
  add: (input: { name: string; date: string; photo: File; by: string }) => Promise<SchoolEvent>;
  remove: (id: string) => Promise<void>;
};

const MAX_PHOTO_BYTES = 8 * 1024 * 1024;

function checkPhoto(file: File) {
  if (!/^image\/(jpeg|png)$/.test(file.type)) throw new Error("photo-type" satisfies AddError);
  if (file.size > MAX_PHOTO_BYTES) throw new Error("photo-size" satisfies AddError);
}

/** Shrinks a photo in the browser so an upload is small: longest side 1600px, JPEG. */
export async function shrinkPhoto(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return file;
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob ?? file), "image/jpeg", 0.82);
  });
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("generic"));
    reader.readAsDataURL(blob);
  });
}

/* ── What ships: no service, no sign-in, no events. ─────────── */

export const notConnectedBackend: EventsBackend = {
  configured: false,
  demo: false,
  async session() {
    return null;
  },
  async signIn() {
    throw new Error("generic" satisfies SignInError);
  },
  async signOut() {},
  async list() {
    return [];
  },
  async add() {
    throw new Error("generic" satisfies AddError);
  },
  async remove() {},
};

/* ── Demo: this browser only. Compiled in with VITE_ADMIN_DEMO=1. ── */

const DEMO_EVENTS = "kps-demo-events";
const DEMO_SESSION = "kps-demo-session";

function readDemo<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeDemo(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* quota: the demo simply forgets */
  }
}

export const demoBackend: EventsBackend = {
  configured: true,
  demo: true,
  async session() {
    const email = readDemo<string | null>(DEMO_SESSION, null);
    return email ? { email } : null;
  },
  async signIn(email, password) {
    if (!email.trim() || !password.trim()) throw new Error("wrong-credentials" satisfies SignInError);
    writeDemo(DEMO_SESSION, email.trim());
    return { email: email.trim() };
  },
  async signOut() {
    writeDemo(DEMO_SESSION, null);
  },
  async list() {
    return readDemo<SchoolEvent[]>(DEMO_EVENTS, []).sort((a, b) => (a.date < b.date ? 1 : -1));
  },
  async add({ name, date, photo, by }) {
    checkPhoto(photo);
    const dataUrl = await blobToDataUrl(await shrinkPhoto(photo));
    const event: SchoolEvent = {
      id: `demo-${Date.now()}`,
      name: name.trim(),
      date,
      photo: dataUrl,
      createdAt: new Date().toISOString(),
      createdBy: by,
    };
    writeDemo(DEMO_EVENTS, [event, ...readDemo<SchoolEvent[]>(DEMO_EVENTS, [])]);
    return event;
  },
  async remove(id) {
    writeDemo(
      DEMO_EVENTS,
      readDemo<SchoolEvent[]>(DEMO_EVENTS, []).filter((event) => event.id !== id),
    );
  },
};

export const eventsBackend: EventsBackend = import.meta.env.VITE_ADMIN_DEMO === "1"
  ? demoBackend
  : notConnectedBackend;
