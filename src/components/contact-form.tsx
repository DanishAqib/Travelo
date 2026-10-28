"use client";

import { useActionState, useId } from "react";

import { sendEnquiry, type ContactState } from "@/app/contact/actions";
import { cx } from "@/components/ui";
import { countries, enquiryTypes } from "@/lib/contact";

const initialState: ContactState = { status: "idle" };

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-maroon/70 focus:bg-white/[0.06] focus:outline-none aria-[invalid=true]:border-coral/60";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendEnquiry, initialState);
  const id = useId();
  const values = state.values ?? {};

  if (state.status === "success" && state.message) {
    return (
      <div role="status" className="rounded-2xl border border-go/30 bg-go/10 p-8 text-center">
        <p className="text-lg font-extrabold">Message sent</p>
        <p className="mt-2 text-sm leading-relaxed text-white/60">{state.message}</p>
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
      <p id={`${id}-${name}-error`} className="mt-1.5 text-xs text-coral">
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
              'bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23ffffff80%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] appearance-none bg-[length:16px] bg-[position:right_14px_center] bg-no-repeat pr-10',
            )}
          >
            <option value="" disabled>
              Select your country
            </option>
            {countries.map((country) => (
              <option key={country} value={country} className="bg-night-800">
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
              'bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23ffffff80%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] appearance-none bg-[length:16px] bg-[position:right_14px_center] bg-no-repeat pr-10',
            )}
          >
            <option value="" disabled>
              What is it about?
            </option>
            {enquiryTypes.map((type) => (
              <option key={type.value} value={type.value} className="bg-night-800">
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

      {/* Honeypot for bots; hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${id}-company-website`}>Company website</label>
        <input id={`${id}-company-website`} name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className={cx("text-sm", state.status === "error" ? "text-coral" : "text-white/40")}>
          {state.status === "error" ? state.message : "We route your message to the right team automatically."}
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-maroon px-7 py-3.5 text-sm leading-5 font-bold text-white shadow-[0_8px_36px_rgb(107_15_26/0.33)] transition-[background-color,scale] hover:bg-[#7d1220] active:scale-[0.98] disabled:opacity-60"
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
      className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-white/50"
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
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-[11px] leading-[16.5px] font-extrabold tracking-[0.1em] text-white/45 uppercase"
    >
      {children}
      {optional ? (
        <span className="ml-1.5 font-semibold tracking-normal text-white/30 normal-case">(if applicable)</span>
      ) : null}
    </label>
  );
}
