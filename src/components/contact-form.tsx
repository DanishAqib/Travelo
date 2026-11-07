"use client";

import { useActionState, useId } from "react";

import { sendEnquiry, type ContactState } from "@/app/contact/actions";
import { cx } from "@/components/ui";
import { countries, enquiryTypes } from "@/lib/contact";

const initialState: ContactState = { status: "idle" };

const fieldClass =
  "w-full rounded-xl border border-[#9ca3af] bg-white px-4 py-3 text-base text-ink placeholder:text-steel transition-colors focus:border-maroon focus:ring-1 focus:ring-maroon focus:outline-none aria-[invalid=true]:border-danger";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);
  const id = useId();
  const values = state.values ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-go bg-white p-8 text-center">
        <p className="text-lg font-extrabold">Message sent</p>
        <p className="mt-2 text-base leading-relaxed text-slate">{state.message}</p>
      </div>
    );
  }

  const field = (name: keyof NonNullable<ContactState["errors"]>) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": state.errors?.[name] ? true : undefined,
    "aria-describedby": state.errors?.[name] ? `${id}-${name}-error` : undefined,
  });

  const error = (name: keyof NonNullable<ContactState["errors"]>) =>
    state.errors?.[name] ? (
      <p id={`${id}-${name}-error`} className="mt-1.5 text-sm font-semibold text-danger">
        {state.errors[name]}
      </p>
    ) : null;

  return (
    <form key={state.attempt ?? 0} action={formAction} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <Label htmlFor={`${id}-name`}>Full name</Label>
        <input {...field("name")} autoComplete="name" defaultValue={values.name} className={fieldClass} />
        {error("name")}
      </div>
      <div>
        <Label htmlFor={`${id}-email`}>Email address</Label>
        <input
          {...field("email")}
          type="email"
          autoComplete="email"
          defaultValue={values.email}
          className={fieldClass}
        />
        {error("email")}
      </div>
      <div>
        <Label htmlFor={`${id}-country`}>Country</Label>
        <div className="relative">
          <select
            {...field("country")}
            defaultValue={values.country ?? ""}
            className={cx(
              fieldClass,
              'bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%234b5563%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] appearance-none bg-[length:16px] bg-[position:right_14px_center] bg-no-repeat pr-10',
            )}
          >
            <option value="" disabled>
              Select your country
            </option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
        {error("country")}
      </div>
      <div>
        <Label htmlFor={`${id}-enquiryType`}>Enquiry type</Label>
        <div className="relative">
          <select
            {...field("enquiryType")}
            defaultValue={values.enquiryType ?? ""}
            className={cx(
              fieldClass,
              'bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%234b5563%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] appearance-none bg-[length:16px] bg-[position:right_14px_center] bg-no-repeat pr-10',
            )}
          >
            <option value="" disabled>
              What is it about?
            </option>
            {enquiryTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
        {error("enquiryType")}
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor={`${id}-reference`} optional>
          Booking / reference number
        </Label>
        <input
          {...field("reference")}
          placeholder="e.g. TRV-102938"
          defaultValue={values.reference}
          className={fieldClass}
        />
        {error("reference")}
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor={`${id}-message`}>Message</Label>
        <textarea {...field("message")} rows={5} defaultValue={values.message} className={cx(fieldClass, "resize-y")} />
        {error("message")}
      </div>

      {/* Honeypot for bots; hidden from people and assistive technology, and named so autofill skips it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-hp`}>Leave this empty</label>
        <input id={`${id}-hp`} name="hp_field" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p
          aria-live="polite"
          className={cx("text-[15px]", state.status === "error" ? "font-semibold text-danger" : "text-slate")}
        >
          {state.status === "error" ? state.message : "We route your message to the right team automatically."}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-maroon px-7 py-3.5 text-base leading-6 font-bold text-white transition-[background-color,scale] hover:bg-[#7d1220] active:scale-[0.98] disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}

function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-steel"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Label({ htmlFor, optional, children }: { htmlFor: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-[15px] leading-5 font-bold text-ink">
      {children}
      {optional ? <span className="ml-1.5 font-medium text-slate">(if applicable)</span> : null}
    </label>
  );
}
