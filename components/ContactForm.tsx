"use client";

import { useState, type FormEvent } from "react";
import { SITE_EMAIL } from "@/lib/site";
import styles from "./SupportPage.module.css";

export function ContactForm({ subject = "", message = "" }: { subject?: string; message?: string }) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const nextErrors: Record<string, string> = {};
    for (const name of ["name", "email", "subject", "message"]) {
      const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      if (!field.value.trim()) nextErrors[name] = `Enter your ${name}.`;
      else if (name === "email" && field.validity.typeMismatch) nextErrors[name] = "Enter an email address with a valid domain.";
      else if (name === "message" && field.value.trim().length < 10) nextErrors[name] = "Enter at least 10 characters.";
    }
    setErrors(nextErrors);
    setSent(false);
    setFailed(false);
    const first = Object.keys(nextErrors)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    setSending(true);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!response.ok) throw new Error("Enquiry submission failed");
      form.reset();
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  function field(name: string) {
    return {
      name, id: `contact-${name}`,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `error-${name}` : undefined,
    };
  }
  function error(name: string) {
    return errors[name] && <p className={styles.error} id={`error-${name}`}>{errors[name]}</p>;
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate onInput={(event) => {
      const { name } = event.target as HTMLInputElement;
      if (errors[name]) setErrors((previous) => ({ ...previous, [name]: "" }));
      if (sent) setSent(false);
    }}>
      <fieldset disabled={sending} className="contents">
      <input type="text" name="company" className="hidden" aria-hidden="true" tabIndex={-1} autoComplete="off" />
      <div className={styles.fields}>
        <div><label htmlFor="contact-name">Full name</label><input {...field("name")} autoComplete="name" required />{error("name")}</div>
        <div><label htmlFor="contact-email">Email address</label><input {...field("email")} type="email" inputMode="email" autoComplete="email" spellCheck={false} required />{error("email")}</div>
      </div>
      <div><label htmlFor="contact-subject">Subject</label><input {...field("subject")} defaultValue={subject} required />{error("subject")}</div>
      <div><label htmlFor="contact-order">Order number <span>(optional)</span></label><input id="contact-order" name="orderNumber" autoComplete="off" spellCheck={false} /></div>
      <div><label htmlFor="contact-message">Message</label><textarea {...field("message")} rows={5} minLength={10} defaultValue={message} required />{error("message")}</div>
      <button type="submit" className="btn-primary" disabled={sending}>{sending ? "Sending…" : "Send enquiry"}</button>
      </fieldset>
      {sent && <p className={styles.status} role="status">Message sent. The team can reply to the email address you supplied.</p>}
      {failed && <p className={styles.error} role="alert">Your message could not be sent. Try again or email <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>.</p>}
    </form>
  );
}
