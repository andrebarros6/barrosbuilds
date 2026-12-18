"use client";

import { useState, type FormEvent } from "react";

type Errors = Partial<Record<"name" | "email" | "brief", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Box 2 of the waybill: the contact form.
 *
 * DRAFT: nothing is sent. Submitting validates the fields and stamps the box
 * "Draft · not sent". Wiring it to Resend (and covering it in the privacy
 * policy) is a launch task, not part of this draft.
 */
export default function ConsigneeForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [stamped, setStamped] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const brief = String(data.get("brief") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Add your name so I know who to reply to.";
    if (!email) next.email = "Add an email address for the reply.";
    else if (!EMAIL.test(email)) next.email = "That email address looks incomplete. Check for a missing @ or domain.";
    if (brief.length < 10) next.brief = "Describe the product in a sentence or two, so the first reply can be useful.";

    setErrors(next);
    setStamped(Object.keys(next).length === 0);
  }

  return (
    <form className="wb-form" onSubmit={onSubmit} noValidate aria-describedby="wb-form-note">
      <div className="wb-field" data-invalid={Boolean(errors.name)}>
        <label htmlFor="wb-name">Your name</label>
        <input id="wb-name" name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "wb-name-err" : undefined} />
        {errors.name && <p id="wb-name-err" className="wb-err">{errors.name}</p>}
      </div>

      <div className="wb-field" data-invalid={Boolean(errors.email)}>
        <label htmlFor="wb-email">Email, for the reply</label>
        <input id="wb-email" name="email" type="email" autoComplete="email" inputMode="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "wb-email-err" : undefined} />
        {errors.email && <p id="wb-email-err" className="wb-err">{errors.email}</p>}
      </div>

      <div className="wb-field">
        <label htmlFor="wb-company">Company (optional)</label>
        <input id="wb-company" name="company" autoComplete="organization" />
      </div>

      <div className="wb-field" data-invalid={Boolean(errors.brief)}>
        <label htmlFor="wb-brief">What should exist that doesn&apos;t yet?</label>
        <textarea
          id="wb-brief"
          name="brief"
          rows={3}
          placeholder="A tool that turns our supplier PDFs into one price list…"
          aria-invalid={Boolean(errors.brief)}
          aria-describedby={errors.brief ? "wb-brief-err" : undefined}
        />
        {errors.brief && <p id="wb-brief-err" className="wb-err">{errors.brief}</p>}
      </div>

      <button type="submit" className="wb-btn">
        Send consignment
      </button>

      <p id="wb-form-note" className="wb-fine">
        Goes to André only. Your details are used to reply, nothing else.
      </p>

      <div role="status" aria-live="polite">
        {stamped && (
          <span className="wb-stamp wb-received">
            Draft · not sent
            <small>This preview does not send messages</small>
          </span>
        )}
      </div>
    </form>
  );
}
