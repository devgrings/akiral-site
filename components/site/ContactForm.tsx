"use client";
import { useActionState } from "react";
import { Button, TextLink } from "@/components/ui/primitives";
import { Field } from "@/components/ui/Field";
import { sendContact, type ContactState } from "@/app/actions/contact";
import type { Dictionary } from "@/content/dictionary";
import s from "./pages.module.css";

export function ContactForm({ t, whatsappHref, privacyHref }: { t: Dictionary["contact"]; whatsappHref: string; privacyHref: string }) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const err = state.status === "invalid" ? state.fields : {};
  const v = "values" in state ? state.values : undefined;

  if (state.status === "ok") {
    return <div className={s.formCard}><p className={`${s.formStatus} ${s.formOk}`} role="status">{t.success}</p></div>;
  }

  return (
    <form className={s.formCard} action={action} noValidate>
      <h2 className={s.h2}>{t.formTitle}</h2>
      <Field label={t.name} name="name" autoComplete="name" required defaultValue={v?.name} error={err.name ? t.errors.name : undefined} />
      <Field label={t.email} name="email" type="email" autoComplete="email" required defaultValue={v?.email} error={err.email ? t.errors.email : undefined} />
      <Field label={t.company} name="company" autoComplete="organization" defaultValue={v?.company} />
      <Field label={t.message} name="message" multiline placeholder={t.messagePh} required defaultValue={v?.message} error={err.message ? t.errors.message : undefined} />
      <div className={s.honeypot} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      {state.status === "invalid" && <p className={`${s.formStatus} ${s.formErr}`} role="alert">{t.invalid}</p>}
      {state.status === "rate_limited" && <p className={s.formStatus} role="alert">{t.rateLimited}</p>}
      {(state.status === "not_configured" || state.status === "error") && (
        <p className={s.formStatus} role="alert">{t.notConfigured} <a href={whatsappHref} target="_blank" rel="noopener">WhatsApp ↗</a></p>
      )}

      <div><Button type="submit" disabled={pending}>{pending ? t.sending : t.submit}</Button></div>
      <p className={s.muted} style={{ fontSize: "0.8125rem" }}>{t.privacyNote} <TextLink href={privacyHref}>{t.privacyLink}</TextLink></p>
    </form>
  );
}
