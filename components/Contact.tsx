"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Lines, Reveal } from "./Reveal";
import { ScrubClip } from "./ScrubClip";
import { topics } from "@/lib/data";
import type { FieldErrors, FormStatus } from "@/types";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://difornet.pages.dev";
const WA = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export default function Contact() {
  const router = useRouter();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [topic, setTopic] = useState("wedding");

  // Any button with data-topic (service cards, celebrate cards) preselects the project type.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element).closest?.("[data-topic]");
      const id = t?.getAttribute("data-topic");
      if (id) setTopic(id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  function validate(form: HTMLFormElement) {
    const d = new FormData(form);
    const name = String(d.get("name") ?? "").trim();
    const email = String(d.get("email") ?? "").trim();
    const phone = String(d.get("whatsapp") ?? "").trim();
    const message = String(d.get("message") ?? "").trim();
    const e: FieldErrors = {};
    if (!name) e.name = "Please enter your name.";
    if (!email && !phone) e.contact = "Add a WhatsApp number or an email so we can reply.";
    else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.contact = "That email address does not look right.";
    if (!message) e.message = "Tell us a little about what you need.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    if (!validate(form)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      const res = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setStatus("success");
        form.reset();
        router.push("/thank-you");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section wrap contact" aria-labelledby="contact-title">
      <div className="contact-copy">
        <Reveal as="p" className="eyebrow">
          07 · Start a project
        </Reveal>
        <h2 id="contact-title" className="h2">
          <Lines lines={["Let’s make", "it happen."]} />
        </h2>
        <Reveal as="p" delay={0.2} className="lead">
          Share the occasion, the date and a rough idea. We reply within 2 business days.
        </Reveal>
        <dl className="facts">
          <div>
            <dt>Based in</dt>
            <dd>Palakkad, Kerala</dd>
          </div>
          <div>
            <dt>Serving</dt>
            <dd>All of Kerala, online</dd>
          </div>
          <div>
            <dt>Reply</dt>
            <dd>Within 2 business days</dd>
          </div>
        </dl>
        {WA ? (
          <a
            className="btn btn-ghost"
            href={`https://wa.me/${WA}?text=${encodeURIComponent("Hi DiforNet, I'd like to talk about a project.")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        ) : null}
      </div>

      <ScrubClip variant="curtain" className="contact-form-wrap">
        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          onSubmit={onSubmit}
          className="form glass"
          noValidate
        >
          <input type="hidden" name="access_key" value={process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? ""} />
          <input type="hidden" name="subject" value="DiforNet — New project enquiry" />
          <input type="hidden" name="redirect" value={`${SITE}/thank-you`} />
          <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" />

          <fieldset className="topics">
            <legend>What do you need?</legend>
            {topics.map((t) => (
              <label key={t.id}>
                <input
                  type="radio"
                  name="project_type"
                  value={t.label}
                  checked={topic === t.id}
                  onChange={() => setTopic(t.id)}
                />
                <span>{t.label}</span>
              </label>
            ))}
          </fieldset>

          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" placeholder="Name" aria-invalid={errors.name ? true : undefined} />
            {errors.name ? <p className="err">{errors.name}</p> : null}
          </div>

          <div className="two">
            <div className="field">
              <label htmlFor="whatsapp">WhatsApp / phone</label>
              <input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 …" aria-invalid={errors.contact ? true : undefined} />
            </div>
            <div className="field">
              <label htmlFor="email">Email (optional)</label>
              <input id="email" name="email" type="email" autoComplete="email" placeholder="you@domain.com" aria-invalid={errors.contact ? true : undefined} />
            </div>
          </div>
          {errors.contact ? <p className="err">{errors.contact}</p> : null}

          <div className="field">
            <label htmlFor="event_date">Event date (if any)</label>
            <input id="event_date" name="event_date" type="date" />
          </div>

          <div className="field">
            <label htmlFor="message">Tell us about it</label>
            <textarea id="message" name="message" rows={4} placeholder="Names, ideas, language, anything we should know" aria-invalid={errors.message ? true : undefined} />
            {errors.message ? <p className="err">{errors.message}</p> : null}
          </div>

          <button type="submit" className="btn btn-block" disabled={status === "loading"}>
            {status === "loading" ? "Sending…" : "Send enquiry"}
          </button>
          <p aria-live="polite" className="form-note">
            {status === "success" ? "Received. We will reply within 2 business days." : null}
            {status === "error" && Object.keys(errors).length === 0 ? "Something went wrong. Please try again." : null}
          </p>
        </form>
      </ScrubClip>
    </section>
  );
}
