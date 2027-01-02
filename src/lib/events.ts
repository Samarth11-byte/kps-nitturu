/**
 * Events, and the seam where the school's login service plugs in.
 *
 * There are three implementations:
 *  - `notConnected`: what ships while no service is configured. Nothing is
 *    stored, nobody can sign in. The Events page shows its empty state and the
 *    sign-in page says so plainly.
 *  - `supabase`: the real one. Used as soon as the build carries both
 *    VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY. The table, the policies and
 *    the photo bucket it needs are written out in docs/admin-backend.md.
 *  - `demo`: only compiled in when the build is made with VITE_ADMIN_DEMO=1,
 *    used for screenshots and for trying the flow in a browser. Everything it
 *    saves lives in this browser's localStorage and never leaves the device.
 */

import type { SupabaseClient } from "@supabase/supabase-js";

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

/* ── Supabase: the real service, once the school's project exists. ── */

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

/** Both build values are present, so there is a service to talk to. */
export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const PHOTO_BUCKET = "event-photos";

/** One row of `public.events`, as written in docs/admin-backend.md. */
type EventRow = {
  id: string;
  name: string;
  date: string;
  photo_path: string;
  created_at: string;
  created_by: string | null;
};

/**
 * The library is a separate chunk, fetched the first time a page needs the
 * service. The home page and the rest of the brochure site never load it.
 */
let clientPromise: Promise<SupabaseClient> | null = null;

function supabase(): Promise<SupabaseClient> {
  if (!clientPromise) {
    clientPromise = import("@supabase/supabase-js").then(({ createClient }) =>
      createClient(SUPABASE_URL ?? "", SUPABASE_ANON_KEY ?? "", {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
      }),
    );
  }
  return clientPromise;
}

function toEvent(client: SupabaseClient, row: EventRow): SchoolEvent {
  const { data } = client.storage.from(PHOTO_BUCKET).getPublicUrl(row.photo_path);
  return {
    id: row.id,
    name: row.name,
    date: row.date,
    photo: data.publicUrl,
    createdAt: row.created_at,
    createdBy: row.created_by ?? undefined,
  };
}

function newPhotoName() {
  const random =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${random}.jpg`;
}

export const supabaseBackend: EventsBackend = {
  configured: true,
  demo: false,

  async session() {
    const client = await supabase();
    const { data, error } = await client.auth.getSession();
    if (error) return null;
    const email = data.session?.user.email;
    return email ? { email } : null;
  },

  async signIn(email, password) {
    const client = await supabase();
    const { data, error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      const wrong =
        error.status === 400 || /invalid login credentials/i.test(error.message);
      throw new Error((wrong ? "wrong-credentials" : "generic") satisfies SignInError);
    }
    return { email: data.user?.email ?? email.trim() };
  },

  async signOut() {
    const client = await supabase();
    // Signing out must never leave the page half-signed-in: if the service
    // cannot be reached, drop the session on this device instead.
    try {
      const { error } = await client.auth.signOut();
      if (!error) return;
    } catch {
      /* fall through to the local sign-out */
    }
    try {
      await client.auth.signOut({ scope: "local" });
    } catch {
      /* nothing left to do; the next load starts signed out */
    }
  },

  async list() {
    const client = await supabase();
    const { data, error } = await client
      .from("events")
      .select("id,name,date,photo_path,created_at,created_by")
      .order("date", { ascending: false })
      .order("created_at", { ascending: false });
    if (error) throw new Error("generic");
    return ((data ?? []) as EventRow[]).map((row) => toEvent(client, row));
  },

  async add({ name, date, photo }) {
    checkPhoto(photo);
    const client = await supabase();
    const { data: auth } = await client.auth.getUser();
    const uid = auth.user?.id;
    if (!uid) throw new Error("generic" satisfies AddError);

    const path = `${uid}/${newPhotoName()}`;
    const upload = await client.storage
      .from(PHOTO_BUCKET)
      .upload(path, await shrinkPhoto(photo), {
        contentType: "image/jpeg",
        cacheControl: "31536000",
        upsert: false,
      });
    if (upload.error) throw new Error("generic" satisfies AddError);

    const { data, error } = await client
      .from("events")
      .insert({ name: name.trim(), date, photo_path: path })
      .select("id,name,date,photo_path,created_at,created_by")
      .single();

    if (error || !data) {
      // Do not leave a photo behind that no event points at.
      await client.storage
        .from(PHOTO_BUCKET)
        .remove([path])
        .catch(() => undefined);
      throw new Error("generic" satisfies AddError);
    }
    return toEvent(client, data as EventRow);
  },

  async remove(id) {
    const client = await supabase();
    const { data: row, error: readError } = await client
      .from("events")
      .select("photo_path")
      .eq("id", id)
      .maybeSingle();
    if (readError) throw new Error("generic");

    // The database decides who may delete: a teacher gets her own events back,
    // anyone else's delete comes back empty.
    const { data: deleted, error } = await client
      .from("events")
      .delete()
      .eq("id", id)
      .select("id");
    if (error) throw new Error("generic");
    if (!deleted || deleted.length === 0) throw new Error("generic");

    const photoPath = (row as { photo_path?: string } | null)?.photo_path;
    if (photoPath) {
      await client.storage
        .from(PHOTO_BUCKET)
        .remove([photoPath])
        .catch(() => undefined);
    }
  },
};

export const eventsBackend: EventsBackend =
  import.meta.env.VITE_ADMIN_DEMO === "1"
    ? demoBackend
    : supabaseConfigured
      ? supabaseBackend
      : notConnectedBackend;
