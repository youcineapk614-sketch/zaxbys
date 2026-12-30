"use client";

import { useMemo, useRef, useState } from "react";
import Rich from "@/components/blog/Rich";
import { formatDate } from "@/lib/format";

// Job finder on /careers. Nothing loads until the visitor searches: then it fetches
// /data/jobs.json (npm run jobs:update) and one small lookup file from /geo (npm run geo:build)
// to turn a ZIP code or "City, ST" into a point. The search never leaves the browser.

const GROUPS = [
  ["cashier", "Cashier / front counter"],
  ["cook", "Cook / kitchen"],
  ["team", "Team member"],
  ["shift", "Shift leader"],
  ["asst", "Assistant manager"],
  ["gm", "General manager and up"],
  ["other", "Office and other"],
];
const groupLabel = Object.fromEntries(GROUPS);
const DISTANCES = [10, 25, 50, 100];
const PAGE = 20;
const STATES = new Set("AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split(" "));

const cache = {};
const getJson = (url) => (cache[url] ??= fetch(url).then((r) => (r.ok ? r.json() : null)).catch(() => null));

// Miles between two [lat, lng] points
function miles([lat1, lng1], [lat2, lng2]) {
  const rad = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2;
  return 3958.8 * 2 * Math.asin(Math.sqrt(a));
}

async function locate(query, data) {
  const q = query.trim();
  if (/^\d{5}$/.test(q)) {
    const chunk = await getJson(`/geo/zip/${q.slice(0, 2)}.json`);
    if (!chunk) return { error: `We couldn't find ZIP code ${q}.` };
    if (chunk[q]) return { point: chunk[q], label: q };
    // PO-box-only ZIPs have no area of their own: use a ZIP number close to it (same town, usually)
    const near = Object.keys(chunk).sort((a, b) => Math.abs(a - q) - Math.abs(b - q))[0];
    return near && Math.abs(near - q) <= 20 ? { point: chunk[near], label: q } : { error: `We couldn't find ZIP code ${q}. Check it, or type your city and state.` };
  }
  const match = q.match(/^(.+?)[,\s]+([A-Za-z]{2})$/);
  const state = match && STATES.has(match[2].toUpperCase()) ? match[2].toUpperCase() : null;
  const city = (state ? match[1] : q).replace(/[.,]/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
  if (!city) return { error: "Type a ZIP code or a city." };
  if (state) {
    const places = (await getJson(`/geo/places/${state}.json`)) || [];
    const place = places.find((p) => p[0] === city) || places.find((p) => p[0].startsWith(city));
    if (place) return { point: [place[2], place[3]], label: `${place[1]}, ${state}` };
    return { error: `We couldn't find ${match[1].trim()}, ${state}. Check the spelling or try a ZIP code.` };
  }
  // No state given: try the cities that have openings
  const job = data.jobs.find((j) => j.c.toLowerCase() === city);
  if (job) return { point: job.ll, label: `${job.c}, ${job.s}` };
  return { error: `Add the state too, for example "${q.replace(/\b\w/g, (c) => c.toUpperCase())}, GA", or use a ZIP code.` };
}

const daysSince = (iso) => (iso ? Math.max(0, Math.floor((Date.now() - Date.parse(`${iso}T12:00:00Z`)) / 86400000)) : null);
const postedLabel = (days) => (days == null ? "Date not listed" : days === 0 ? "Posted today" : days === 1 ? "Posted yesterday" : `Posted ${days} days ago`);

const field = "w-full rounded-xl border-2 border-black/10 bg-white px-3 py-2.5 text-base text-ink outline-none transition focus:border-brand-yellow";

function JobCard({ job, data }) {
  const old = job.days != null && job.days > data.oldAfterDays;
  const hours = [job.ft && "Full-time", job.pt && "Part-time"].filter(Boolean).join(" or ");
  const shifts = job.sh.map((i) => data.shifts[i]).filter((s) => /^(day|night) shift$|weekend/i.test(s));
  const perks = job.b.map((i) => data.benefits[i]).slice(0, 4);
  const address = [job.a, `${job.c}, ${job.s} ${job.z || ""}`.trim()].filter(Boolean).join(", ");
  const apply = job.u.startsWith("http") ? job.u : `${data.up}${job.u}`;
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Zaxby's ${address}`)}`;

  return (
    // Phones: Apply comes last, full width. Wider screens: Apply sits top right.
    <li className="flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:grid sm:grid-cols-[1fr_auto] sm:gap-x-4 sm:p-5">
      <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-red">{groupLabel[job.g]}</p>
          <h3 className="mt-0.5 font-display text-lg font-bold text-brand-navy">{job.t}</h3>
          <p className="mt-1 text-sm text-ink/70">
            {address} ·{" "}
            <a href={map} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-red hover:underline">
              {job.dist < 1 ? "under 1 mile" : `${job.dist.toFixed(job.dist < 10 ? 1 : 0)} miles`}
            </a>
          </p>
      </div>
      <a
        href={apply}
        target="_blank"
        rel="nofollow noopener noreferrer"
        className="order-last mt-4 inline-flex items-center justify-center rounded-full bg-brand-red px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-navy sm:order-none sm:col-start-2 sm:row-span-3 sm:row-start-1 sm:mt-0 sm:self-start"
      >
        Apply ↗
      </a>
      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
        <span className={`rounded-full px-2.5 py-1 ${job.p ? "bg-emerald-50 text-emerald-800" : "bg-black/5 text-ink/60"}`}>{job.p || "Pay not listed"}</span>
        {hours && <span className="rounded-full bg-cream px-2.5 py-1 text-brand-navy">{hours}</span>}
        {shifts.map((s) => (
          <span key={s} className="rounded-full bg-cream px-2.5 py-1 text-brand-navy">{s}</span>
        ))}
        <span className={`rounded-full px-2.5 py-1 ${old ? "bg-amber-100 text-amber-900" : "bg-black/5 text-ink/60"}`}>
          {old ? `Posted ${data.oldAfterDays}+ days ago, may be filled` : postedLabel(job.days)}
        </span>
      </div>
      {perks.length > 0 && <p className="mt-2 text-xs text-ink/60">Benefits listed: {perks.join(", ")}</p>}
    </li>
  );
}

export default function JobFinder({ heading, checked, note }) {
  const [query, setQuery] = useState("");
  const [radius, setRadius] = useState(25);
  const [hours, setHours] = useState("any");
  const [group, setGroup] = useState("all");
  const [status, setStatus] = useState({ state: "idle" });
  const [shown, setShown] = useState(PAGE);
  const dataRef = useRef(null);

  async function search(getPlace) {
    setStatus({ state: "loading" });
    const data = dataRef.current || (await getJson("/data/jobs.json"));
    if (!data) return setStatus({ state: "error", message: "The job list didn't load. Check your connection and try again." });
    dataRef.current = data;
    const place = await getPlace(data);
    if (place.error) return setStatus({ state: "error", message: place.error });
    const jobs = data.jobs
      .map((j) => ({ ...j, dist: miles(place.point, j.ll), days: daysSince(j.d) }))
      .filter((j) => j.days == null || j.days <= data.maxAgeDays)
      .sort((a, b) => a.dist - b.dist || (a.days ?? 99) - (b.days ?? 99));
    setShown(PAGE);
    setStatus({ state: "done", place, data, jobs });
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return setStatus({ state: "error", message: "Type a ZIP code or a city first." });
    search((data) => locate(query, data));
  }

  function locateMe() {
    if (!navigator.geolocation) return setStatus({ state: "error", message: "Your browser can't share its location. Type a ZIP code instead." });
    setStatus({ state: "loading" });
    navigator.geolocation.getCurrentPosition(
      (pos) => search(() => ({ point: [pos.coords.latitude, pos.coords.longitude], label: "your location" })),
      () => setStatus({ state: "error", message: "We couldn't get your location. Type a ZIP code instead." }),
      { timeout: 10000, maximumAge: 600000 }
    );
  }

  // Filters apply to the jobs already sorted by distance
  const view = useMemo(() => {
    if (status.state !== "done") return null;
    const byHours = status.jobs.filter((j) => hours === "any" || (hours === "ft" ? j.ft : j.pt));
    const inRange = byHours.filter((j) => j.dist <= radius);
    const counts = inRange.reduce((m, j) => ((m[j.g] = (m[j.g] || 0) + 1), m), {});
    const list = inRange.filter((j) => group === "all" || j.g === group);
    const nearest = list.length ? [] : byHours.filter((j) => group === "all" || j.g === group).slice(0, 5);
    return { counts, total: inRange.length, list, nearest };
  }, [status, hours, radius, group]);

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      <form onSubmit={onSubmit} className="rounded-2xl bg-cream p-4 sm:p-5">
        <label htmlFor="job-place" className="mb-2 block font-display font-bold text-brand-navy">
          Your ZIP code or city
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            id="job-place"
            type="text"
            inputMode="search"
            autoComplete="postal-code"
            placeholder="e.g. 30144 or Kennesaw, GA"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={field}
          />
          <button type="submit" className="shrink-0 rounded-xl bg-brand-red px-6 py-2.5 font-bold text-white transition hover:bg-brand-navy">
            Find jobs
          </button>
        </div>
        <button type="button" onClick={locateMe} className="mt-2 text-sm font-semibold text-brand-red hover:underline">
          📍 Use my location
        </button>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold text-brand-navy">
            Distance
            <select value={radius} onChange={(e) => setRadius(Number(e.target.value))} className={`${field} mt-1`}>
              {DISTANCES.map((d) => (
                <option key={d} value={d}>Within {d} miles</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-brand-navy">
            Hours
            <select value={hours} onChange={(e) => setHours(e.target.value)} className={`${field} mt-1`}>
              <option value="any">Full-time or part-time</option>
              <option value="ft">Full-time</option>
              <option value="pt">Part-time</option>
            </select>
          </label>
        </div>
      </form>

      <div className="mt-5" aria-live="polite">
        {status.state === "idle" && <p className="text-sm text-ink/70">Type your ZIP code or city to see the closest openings.</p>}
        {status.state === "loading" && <p className="text-sm font-semibold text-brand-navy">Finding jobs…</p>}
        {status.state === "error" && <p className="rounded-xl bg-brand-red/5 px-4 py-3 text-sm font-semibold text-brand-red">{status.message}</p>}
        {view && (
          <>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Job type">
              {[["all", "All jobs", view.total], ...GROUPS.map(([g, label]) => [g, label, view.counts[g] || 0])]
                .filter(([g, , count]) => g === "all" || count > 0 || g === group)
                .map(([g, label, count]) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={group === g}
                    onClick={() => {
                      setGroup(g);
                      setShown(PAGE);
                    }}
                    className={`rounded-full border-2 px-3 py-1 text-sm font-semibold transition ${
                      group === g ? "border-brand-red bg-brand-red text-white" : "border-black/10 bg-white text-brand-navy hover:border-brand-yellow"
                    }`}
                  >
                    {label} ({count})
                  </button>
                ))}
            </div>

            {view.list.length > 0 ? (
              <>
                <p className="mt-4 text-sm font-semibold text-brand-navy">
                  {view.list.length} {view.list.length === 1 ? "opening" : "openings"} within {radius} miles of {status.place.label}
                </p>
                <ul className="mt-3 space-y-3">
                  {view.list.slice(0, shown).map((job) => (
                    <JobCard key={job.id} job={job} data={status.data} />
                  ))}
                </ul>
                {view.list.length > shown && (
                  <button
                    type="button"
                    onClick={() => setShown((s) => s + PAGE)}
                    className="mt-4 w-full rounded-xl border-2 border-brand-navy px-4 py-2.5 font-bold text-brand-navy transition hover:bg-brand-navy hover:text-white"
                  >
                    Show more ({view.list.length - shown} left)
                  </button>
                )}
              </>
            ) : (
              <>
                <p className="mt-4 rounded-xl bg-brand-yellow/15 px-4 py-3 text-sm text-ink/80">
                  We didn&apos;t find openings within {radius} miles of {status.place.label}. Try a wider distance, or check the careers link on zaxbys.com, because not every restaurant posts its jobs where we look.
                  {view.nearest.length > 0 && " The closest ones we know of:"}
                </p>
                {view.nearest.length > 0 && (
                  <ul className="mt-3 space-y-3">
                    {view.nearest.map((job) => (
                      <JobCard key={job.id} job={job} data={status.data} />
                    ))}
                  </ul>
                )}
              </>
            )}
            <p className="mt-4 text-xs text-ink/60">Apply opens the employer&apos;s hiring page on Workstream. We don&apos;t see or store your application.</p>
          </>
        )}
      </div>

      <p className="mt-5 text-sm leading-relaxed text-ink/70">
        <strong className="text-brand-navy">Jobs checked {formatDate(checked)}.</strong> {note && <Rich text={note} />}
      </p>
    </div>
  );
}
