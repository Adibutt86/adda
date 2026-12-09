"use client";

import { useActionState, useState } from "react";
import { sendMessage } from "@/app/contact/actions";
import { CONTACT } from "@/data/company";
import { FIELDS, MAX, initialState, validate, type Errors, type Field, type Values } from "@/lib/contact";

const LABELS: Record<Field, string> = { name: "Name", email: "Email", phone: "Phone", subject: "Subject", message: "Message" };

const read = (form: HTMLFormElement): Values => {
  const data = new FormData(form);
  return Object.fromEntries(FIELDS.map((f) => [f, String(data.get(f) ?? "")])) as Values;
};

const mailto = (v: Values) =>
  `mailto:${CONTACT.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(
    `${v.message}\n\nName: ${v.name}\nEmail: ${v.email}${v.phone ? `\nPhone: ${v.phone}` : ""}`,
  )}`;

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initialState);
  const [clientErrors, setClientErrors] = useState<Errors>({});

  // Errors from the browser check win; otherwise show what the server found.
  const errors: Errors = Object.keys(clientErrors).length ? clientErrors : state.errors;
  const failed = Object.keys(errors) as Field[];
  const values = state.values;

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    const found = validate(read(event.currentTarget));
    setClientErrors(found);
    if (Object.keys(found).length) {
      event.preventDefault();
      const first = FIELDS.find((f) => found[f]);
      if (first) (event.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
    }
  };

  const clear = (field: Field) => {
    if (clientErrors[field]) setClientErrors(({ [field]: _gone, ...rest }) => rest);
  };

  if (state.status === "success") {
    return (
      <div className="flow__panel contact-result" role="status">
        <h3 tabIndex={-1} autoFocus>
          Thank you, your message has been sent.
        </h3>
        <p>We will reply to the email address you gave as soon as we can.</p>
        <button className="btn btn--outline btn--sm" type="button" onClick={() => window.location.reload()}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      className="flow__panel form-grid"
      action={action}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="contact-form-title"
    >
      <h2 id="contact-form-title" className="contact-form__title">
        Send us a message
      </h2>

      {failed.length > 0 && (
        <div className="error-summary" role="alert">
          <p>{failed.length === 1 ? "Please correct 1 field:" : `Please correct ${failed.length} fields:`}</p>
          <ul>
            {failed.map((f) => (
              <li key={f}>
                <a
                  href={`#contact-${f}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(`contact-${f}`)?.focus();
                  }}
                >
                  {LABELS[f]}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {state.status === "error" && state.message && (
        <div className="error-summary" role="alert">
          <p>{state.message}</p>
        </div>
      )}

      {state.status === "unconfigured" && (
        <div className="contact-result contact-result--notice" role="status">
          <h3>Our online form can&rsquo;t send email yet.</h3>
          <p>Your message is still filled in below. You can send it from your own email app instead:</p>
          <div className="btn-row">
            <a className="btn btn--primary btn--sm" href={mailto(values)}>
              Open in my email app
            </a>
          </div>
          <p className="text-muted">
            Or call {CONTACT.phones.map((p) => `${p.name} on ${p.display}`).join(" or ")}.
          </p>
        </div>
      )}

      <div className="form-grid form-grid--2">
        <Text field="name" label="Name" required autoComplete="name" defaultValue={values.name} error={errors.name} onInput={clear} />
        <Text field="email" label="Email" required type="email" autoComplete="email" inputMode="email" defaultValue={values.email} error={errors.email} onInput={clear} />
        <Text field="phone" label="Phone" type="tel" autoComplete="tel" inputMode="tel" defaultValue={values.phone} error={errors.phone} onInput={clear} />
        <Text field="subject" label="Subject" required defaultValue={values.subject} error={errors.subject} onInput={clear} />
      </div>

      <div className="field">
        <label className="field__label" htmlFor="contact-message">
          Message <span className="text-muted">(required)</span>
        </label>
        <textarea
          className="textarea"
          id="contact-message"
          name="message"
          rows={6}
          maxLength={MAX.message}
          required
          defaultValue={values.message}
          aria-invalid={errors.message ? "true" : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          onInput={() => clear("message")}
        />
        {errors.message && (
          <p className="field__error" id="contact-message-error">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: people never see or fill this; form-filling bots do. */}
      <div className="contact-hp" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="field__hint">
        We use your details only to reply to your message. See our <a href="/privacy/">privacy policy</a>.
      </p>

      <div className="btn-row">
        <button className="btn btn--primary" type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}

function Text({
  field,
  label,
  required,
  type = "text",
  autoComplete,
  inputMode,
  defaultValue,
  error,
  onInput,
}: {
  field: Field;
  label: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
  inputMode?: "email" | "tel";
  defaultValue: string;
  error?: string;
  onInput: (f: Field) => void;
}) {
  const id = `contact-${field}`;
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label} <span className="text-muted">({required ? "required" : "optional"})</span>
      </label>
      <input
        className="input"
        id={id}
        name={field}
        type={type}
        required={required}
        maxLength={MAX[field]}
        autoComplete={autoComplete}
        inputMode={inputMode}
        defaultValue={defaultValue}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        onInput={() => onInput(field)}
      />
      {error && (
        <p className="field__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
