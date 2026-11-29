"use client";
import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import s from "./interactive.module.css";

type Common = { label: string; hint?: string; error?: string };
type InputProps = Common & { multiline?: false } & InputHTMLAttributes<HTMLInputElement>;
type AreaProps = Common & { multiline: true } & TextareaHTMLAttributes<HTMLTextAreaElement>;

/** Campo de formulário com rótulo visível, dica e erro associados por aria-describedby. */
export function Field(props: InputProps | AreaProps) {
  const id = useId();
  const { label, hint, error, multiline, ...rest } = props;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const shared = { id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, className: s.control };

  return (
    <div className={`${s.field} ${error ? s.hasError : ""}`}>
      <label htmlFor={id} className={s.label}>
        {label}
        {rest.required && <span className={s.req} aria-hidden="true"> *</span>}
      </label>
      {multiline ? (
        <textarea rows={4} {...shared} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input {...shared} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
      )}
      {hint && !error && <p id={`${id}-hint`} className={s.hint}>{hint}</p>}
      {error && <p id={`${id}-error`} className={s.error} role="alert">{error}</p>}
    </div>
  );
}
