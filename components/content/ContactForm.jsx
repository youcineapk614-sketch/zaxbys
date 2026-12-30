"use client";

import { useState } from "react";
import { site } from "@/data/site";

const topics = ["Price correction", "Menu item missing or changed", "Feedback on the site", "Privacy request", "Partnership or advertising", "Something else"];

// No backend: the form builds a pre-filled email in the visitor's own mail app.
export default function ContactForm({ heading }) {
  const [form, setForm] = useState({ name: "", topic: topics[0], location: "", message: "" });
  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const header = form.location ? `Name: ${form.name}\nCity / ZIP: ${form.location}` : `Name: ${form.name}`;
    const body = `${header}\n\n${form.message}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`[${form.topic}] ${site.name}`)}&body=${encodeURIComponent(body)}`;
  };

  const field = "mt-1 w-full rounded-xl border border-black/10 bg-cream/50 px-4 py-2.5 text-sm outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20";

  return (
    <div>
      {heading && <h2 className="mb-4 text-2xl font-extrabold sm:text-3xl">{heading}</h2>}
      <form onSubmit={submit} className="grid gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:grid-cols-2 sm:p-6">
        <label className="text-sm font-semibold text-brand-navy">
          Your name
          <input required value={form.name} onChange={update("name")} className={field} autoComplete="name" />
        </label>
        <label className="text-sm font-semibold text-brand-navy">
          Topic
          <select value={form.topic} onChange={update("topic")} className={field}>
            {topics.map((topic) => <option key={topic}>{topic}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-brand-navy sm:col-span-2">
          City or ZIP <span className="font-normal text-ink/65">(helps with price corrections)</span>
          <input value={form.location} onChange={update("location")} className={field} autoComplete="postal-code" />
        </label>
        <label className="text-sm font-semibold text-brand-navy sm:col-span-2">
          Message
          <textarea required rows={5} value={form.message} onChange={update("message")} className={field} placeholder="For a price correction, include the item, the price you paid, and the date." />
        </label>
        <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink/65">This opens your email app with the message ready to send to {site.email}.</p>
          <button type="submit" className="rounded-full bg-brand-red px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-red-dark">
            Write email
          </button>
        </div>
      </form>
    </div>
  );
}
