# Connecting the school's login

The site is static files on GitHub Pages. Nothing on it can check a password,
because no code of ours runs on a server. A real login needs a service that
holds the accounts and the data, and the pages talk to it from the browser.

This is the plan for that service. It is not connected yet: until it is, the
Events page shows "No events yet." and `/admin` is not routed at all.

## Which service, and why

**Supabase.** One service gives all three pieces a login needs:

| What | Supabase free plan |
| --- | --- |
| Accounts (email and password) | 50,000 monthly active users |
| Database (the events table) | 500 MB |
| Photo storage | 1 GB, max 50 MB per file |
| Bandwidth out | 5 GB a month |
| Card needed | No |

Checked at https://supabase.com/pricing on 2 January 2027.

The alternative was Firebase. It is also free at this size, but on the no-cost
Spark plan Cloud Storage is not available for new projects, so photos would
need the Blaze plan, which means a card on file. Firestore's own no-cost
allowance (1 GiB stored, 50k reads and 20k writes a day) is generous enough;
storage is the part that pushes it onto billing. Checked at
https://firebase.google.com/pricing on 2 January 2027.

One caveat that matters for a school: **a free Supabase project pauses after a
week with no activity.** A paused project means the Events page has nothing to
read until someone unpauses it in the dashboard. A scheduled GitHub Actions
workflow that makes one tiny query a week keeps it awake, and costs nothing.
That workflow goes in with the backend, not before.

## What to run in the project

Once the project exists (SQL editor, one paste):

```sql
-- The events a teacher adds.
create table public.events (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  date date not null,
  photo_path text not null,
  created_at timestamptz not null default now(),
  created_by uuid not null default auth.uid()
);

alter table public.events enable row level security;

-- Anyone may read the events: they are on the public page.
create policy "events are public to read"
  on public.events for select using (true);

-- Only signed-in staff may add one.
create policy "staff add events"
  on public.events for insert to authenticated with check (true);

-- A teacher can take back a mistake. The headmistress can remove any.
create policy "staff remove their own events"
  on public.events for delete to authenticated using (created_by = auth.uid());
```

```sql
-- Where the photos live. Public bucket: the photos are on a public page.
insert into storage.buckets (id, name, public)
values ('event-photos', 'event-photos', true);

create policy "event photos are public to read"
  on storage.objects for select using (bucket_id = 'event-photos');

create policy "staff upload event photos"
  on storage.objects for insert to authenticated with check (bucket_id = 'event-photos');

create policy "staff delete their own event photos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'event-photos' and owner = auth.uid());
```

## Accounts

- Turn **public sign-up off** in Authentication settings. The only accounts are
  the ones the school office makes, one per teacher, by invite to their email.
- Every teacher who uploads needs an email address. That is the one thing the
  school has to supply that the site cannot invent.
- If a teacher leaves, delete the account; their events stay on the site.

## Wiring it into the code

`src/lib/events.ts` has one seam: `EventsBackend`. When the project exists, a
`supabaseBackend` is written there with the same seven methods, and it takes the
place of `notConnectedBackend`. Nothing on the Events or Admin pages changes.

The build then needs two values, both public and safe in a browser:

```
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_ANON_KEY=<the anon key>
```

The anon key is meant to be public: the rules above are what protect the data,
not the key. The service role key must never appear in this repo or the build.

## Turning it on

1. Connect the backend and set the two values in the Pages build.
2. Set `pageFlags.events` and `pageFlags.admin` to `true` in
   `src/content/site.ts`.
3. Create the accounts.
4. Add the weekly keep-awake workflow.

The demo backend (`VITE_ADMIN_DEMO=1`) is for trying the flow in a browser. It
stores events in localStorage, never leaves the device, and is not part of a
normal build.

## Checking the wiring before the project exists

`test/` carries a stand-in for Supabase and a browser test that drives the whole
flow against it, so the code can be proven before there is a project to point at:

    npm ci
    bash test/run-e2e.sh

It builds the site with the two values pointed at `127.0.0.1`, turns the two page
flags on for the length of the run and puts them back afterwards, then signs in,
publishes two events with photos, checks the photos load on the Events page,
refuses a delete by a teacher who did not create the event, deletes both events,
and checks the photos go with them. Screenshots land in `test/shots/`.

The stub speaks only the parts of the Supabase API this site uses, with the
policies above simulated. Nothing in `test/` ever talks to the real project, and
none of it is part of a build.

