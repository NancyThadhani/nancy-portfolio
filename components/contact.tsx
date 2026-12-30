"use client";

import { ArrowUpRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { mailto, site } from "@/data/site";

export function Contact() {
  const [status, setStatus] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const topic = String(data.get("topic"));
    const message = String(data.get("message")).trim();
    window.location.assign(mailto(`${topic}: ${name}`, `${message}\n\n${name}`));
    setStatus("Your email app should open with this message. Press send there to deliver it.");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Email address copied.");
    } catch {
      setStatus(`Could not copy. The address is ${site.email}`);
    }
  }

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-balance text-4xl font-semibold tracking-tighter sm:text-5xl">
            Have something worth building?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            I&apos;m open to freelance projects, collaborations and software engineering
            opportunities. If you have an idea, let&apos;s discuss how to build it.
          </p>
          <a
            href={mailto("Hello Nancy")}
            className="mt-8 inline-block break-all font-medium underline underline-offset-4 hover:text-accent"
          >
            {site.email}
          </a>
          <div className="mt-3 flex flex-wrap gap-x-6">
            <button type="button" onClick={copyEmail} className="text-link cursor-pointer">
              Copy email
            </button>
            <a className="text-link" href={site.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} aria-hidden />
            </a>
            <a className="text-link" href={site.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <label className="block text-sm font-medium">
            Your name
            <input name="name" required autoComplete="name" className="field" />
          </label>
          <label className="block text-sm font-medium">
            What is this about?
            <select name="topic" className="field">
              <option>Freelance project</option>
              <option>Internship opportunity</option>
              <option>Collaboration</option>
            </select>
          </label>
          <label className="block text-sm font-medium">
            Message
            <textarea name="message" required rows={5} maxLength={1500} className="field" />
          </label>
          <button type="submit" className="btn btn-dark cursor-pointer">
            Open in email app
          </button>
          <p role="status" className="min-h-5 text-sm text-muted">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}