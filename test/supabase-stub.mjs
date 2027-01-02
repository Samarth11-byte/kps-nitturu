/**
 * A stand-in for a Supabase project, for testing the site's backend locally.
 *
 * It speaks just enough of the real API: password sign-in, the events table
 * with the policies from docs/admin-backend.md, and the event-photos bucket.
 * Nothing here is deployed; it is a test double on 127.0.0.1.
 *
 * Usage: node supabase-stub.mjs [port]
 *   POST /__state  -> JSON dump of what the stub holds (for assertions)
 *   POST /__reset  -> back to one teacher, no events
 */
import { createServer } from "node:http";

const port = Number(process.argv[2] ?? 54321);
const BUCKET = "event-photos";

const TEACHER = {
  id: "11111111-1111-4111-8111-111111111111",
  email: "teacher@kps.test",
  password: "correct-horse",
};
const OTHER = {
  id: "22222222-2222-4222-8222-222222222222",
  email: "other@kps.test",
  password: "another-horse",
};

let users = [];
let sessions = new Map();
let events = [];
let objects = new Map();
let calls = [];

function reset() {
  users = [TEACHER, OTHER];
  sessions = new Map();
  events = [];
  objects = new Map();
  calls = [];
}

function userBody(u) {
  return {
    id: u.id,
    aud: "authenticated",
    role: "authenticated",
    email: u.email,
    email_confirmed_at: "2027-01-01T00:00:00Z",
    app_metadata: { provider: "email", providers: ["email"] },
    user_metadata: {},
    created_at: "2027-01-01T00:00:00Z",
  };
}

function sessionBody(u) {
  const token = `stub-token-${u.id}-${Math.random().toString(16).slice(2)}`;
  sessions.set(token, u);
  return {
    access_token: token,
    token_type: "bearer",
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    refresh_token: `stub-refresh-${u.id}`,
    user: userBody(u),
  };
}

function bearer(req) {
  const raw = req.headers.authorization ?? "";
  const token = raw.replace(/^Bearer\s+/i, "");
  return sessions.get(token) ?? null;
}


/** storage-js uploads the file as multipart/form-data; pull the file part out. */
function multipartFile(raw, contentType) {
  const match = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType ?? "");
  if (!match) return { bytes: raw, type: contentType };
  const boundary = `--${(match[1] ?? match[2]).trim()}`;
  let cursor = raw.indexOf(boundary);
  while (cursor !== -1) {
    const next = raw.indexOf(boundary, cursor + boundary.length);
    if (next === -1) break;
    let part = raw.subarray(cursor + boundary.length, next);
    if (part[0] === 0x0d && part[1] === 0x0a) part = part.subarray(2);
    if (part[part.length - 2] === 0x0d && part[part.length - 1] === 0x0a) {
      part = part.subarray(0, part.length - 2);
    }
    const headerEnd = part.indexOf("\r\n\r\n");
    if (headerEnd !== -1) {
      const headers = part.subarray(0, headerEnd).toString();
      if (/filename=/i.test(headers)) {
        const type = /content-type:\s*([^\r\n]+)/i.exec(headers);
        return { bytes: part.subarray(headerEnd + 4), type: type ? type[1].trim() : "image/jpeg" };
      }
    }
    cursor = next;
  }
  return { bytes: raw, type: contentType };
}

function projectRows(rows, select) {
  if (!select || select === "*") return rows;
  const cols = select.split(",").map((c) => c.trim()).filter(Boolean);
  return rows.map((row) => {
    const out = {};
    for (const col of cols) if (col in row) out[col] = row[col];
    return out;
  });
}

function send(res, status, body, headers = {}) {
  const payload = body === undefined ? "" : JSON.stringify(body);
  res.writeHead(status, {
    "content-type": "application/json",
    "access-control-allow-origin": "*",
    "access-control-expose-headers": "content-range, x-client-info",
    ...headers,
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => resolve(Buffer.concat(chunks)));
  });
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${port}`);
  const path = url.pathname;
  calls.push(`${req.method} ${path}${url.search}`);

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET,POST,PATCH,PUT,DELETE,HEAD,OPTIONS",
      "access-control-allow-headers":
        "authorization, apikey, content-type, accept, prefer, x-client-info, x-upsert, cache-control, x-supabase-api-version, range, accept-profile, content-profile",
      "access-control-max-age": "86400",
    });
    return res.end();
  }

  const raw = await readBody(req);

  if (path === "/__state") return send(res, 200, { events, objects: [...objects.keys()], calls });
  if (path === "/__reset") {
    reset();
    return send(res, 200, { ok: true });
  }

  /* ── auth ── */
  if (path === "/auth/v1/token" && req.method === "POST") {
    const grant = url.searchParams.get("grant_type");
    let body = {};
    try {
      body = JSON.parse(raw.toString() || "{}");
    } catch {
      /* empty */
    }
    if (grant === "password") {
      const found = users.find(
        (u) => u.email.toLowerCase() === String(body.email ?? "").toLowerCase(),
      );
      if (!found || found.password !== body.password) {
        return send(res, 400, {
          error: "invalid_grant",
          error_code: "invalid_credentials",
          error_description: "Invalid login credentials",
          msg: "Invalid login credentials",
        });
      }
      return send(res, 200, sessionBody(found));
    }
    if (grant === "refresh_token") {
      const id = String(body.refresh_token ?? "").replace("stub-refresh-", "");
      const found = users.find((u) => u.id === id);
      if (!found) return send(res, 400, { error: "invalid_grant" });
      return send(res, 200, sessionBody(found));
    }
    return send(res, 400, { error: "unsupported_grant_type" });
  }

  if (path === "/auth/v1/user" && req.method === "GET") {
    const who = bearer(req);
    if (!who) return send(res, 401, { message: "invalid claim: missing sub claim" });
    return send(res, 200, userBody(who));
  }

  if (path === "/auth/v1/logout" && req.method === "POST") {
    const who = bearer(req);
    if (!who) return send(res, 401, { message: "no session" });
    for (const [token, u] of sessions) if (u.id === who.id) sessions.delete(token);
    res.writeHead(204, { "access-control-allow-origin": "*" });
    return res.end();
  }

  if (path === "/auth/v1/settings") return send(res, 200, { external: {}, disable_signup: true });

  /* ── the events table, with the documented policies ── */
  if (path === "/rest/v1/events") {
    const select = url.searchParams.get("select");
    const prefer = String(req.headers.prefer ?? "");

    if (req.method === "GET") {
      let rows = [...events].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
      const idFilter = url.searchParams.get("id");
      if (idFilter && idFilter.startsWith("eq.")) {
        rows = rows.filter((row) => row.id === idFilter.slice(3));
      }
      const projected = projectRows(rows, select);
      // PostgREST returns a bare object when the client asks for one (.single(),
      // .maybeSingle()), and 406 when the count is not exactly one.
      if (String(req.headers.accept ?? "").includes("vnd.pgrst.object+json")) {
        if (projected.length !== 1) {
          return send(res, 406, {
            code: "PGRST116",
            message: "JSON object requested, multiple (or no) rows returned",
          });
        }
        return send(res, 200, projected[0]);
      }
      return send(res, 200, projected);
    }

    const who = bearer(req);
    if (!who) {
      return send(res, 401, { code: "42501", message: "permission denied for table events" });
    }

    if (req.method === "POST") {
      let body = {};
      try {
        body = JSON.parse(raw.toString() || "{}");
      } catch {
        /* empty */
      }
      const list = Array.isArray(body) ? body : [body];
      const created = list.map((row) => {
        const name = String(row.name ?? "");
        if (name.length < 1 || name.length > 120) throw new Error("check constraint");
        return {
          id: crypto.randomUUID(),
          name,
          date: row.date,
          photo_path: row.photo_path,
          created_at: new Date().toISOString(),
          created_by: who.id,
        };
      });
      events.push(...created);
      if (prefer.includes("return=representation")) {
        const rows = projectRows(created, select);
        const wantsObject = String(req.headers.accept ?? "").includes("vnd.pgrst.object+json");
        if (wantsObject) {
          if (rows.length !== 1) {
            return send(res, 406, {
              code: "PGRST116",
              message: "JSON object requested, multiple (or no) rows returned",
            });
          }
          return send(res, 201, rows[0]);
        }
        return send(res, 201, rows);
      }
      res.writeHead(201, { "access-control-allow-origin": "*" });
      return res.end();
    }

    if (req.method === "DELETE") {
      const idFilter = url.searchParams.get("id") ?? "";
      const wanted = idFilter.startsWith("eq.") ? idFilter.slice(3) : null;
      const removed = events.filter((e) => e.id === wanted && e.created_by === who.id);
      events = events.filter((e) => !removed.includes(e));
      if (prefer.includes("return=representation")) {
        return send(res, 200, projectRows(removed, select ?? "id"));
      }
      res.writeHead(204, { "access-control-allow-origin": "*" });
      return res.end();
    }
    return send(res, 405, { message: "method not allowed" });
  }

  /* ── storage: the event-photos bucket ── */
  const uploadPrefix = `/storage/v1/object/${BUCKET}`;
  if (path.startsWith(`${uploadPrefix}/`) && req.method === "POST") {
    const who = bearer(req);
    if (!who) return send(res, 401, { statusCode: "401", error: "Unauthorized" });
    const key = path.slice(uploadPrefix.length + 1);
    const file = multipartFile(raw, req.headers["content-type"]);
    objects.set(key, { bytes: file.bytes, owner: who.id, type: file.type });
    return send(res, 200, { Key: `${BUCKET}/${key}`, Id: crypto.randomUUID() });
  }

  if (path === uploadPrefix && req.method === "DELETE") {
    const who = bearer(req);
    if (!who) return send(res, 401, { statusCode: "401", error: "Unauthorized" });
    let prefixes = [];
    try {
      prefixes = JSON.parse(raw.toString() || "{}").prefixes ?? [];
    } catch {
      /* empty */
    }
    const done = [];
    for (const prefix of prefixes) {
      const held = objects.get(prefix);
      if (held && held.owner === who.id) {
        objects.delete(prefix);
        done.push({ name: prefix });
      }
    }
    return send(res, 200, done);
  }

  const publicPrefix = `/storage/v1/object/public/${BUCKET}/`;
  if (path.startsWith(publicPrefix) && req.method === "GET") {
    const key = path.slice(publicPrefix.length);
    if (!objects.has(key)) return send(res, 400, { error: "not found" });
    const held = objects.get(key);
    res.writeHead(200, {
      "content-type": held.type ?? "image/jpeg",
      "access-control-allow-origin": "*",
      "cache-control": "public, max-age=31536000",
    });
    return res.end(held.bytes);
  }

  send(res, 404, { message: `stub has no route for ${req.method} ${path}` });
});

reset();
server.listen(port, "127.0.0.1", () => {
  console.log(`supabase stub listening on http://127.0.0.1:${port}`);
});
