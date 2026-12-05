"use client";

import { useEffect, useState } from "react";
import type { BookingFormData, EventItem, FormField } from "@/types/templates.types";
import { useDummySubmit } from "@/components/ui/useDummySubmit";
import { Icon } from "@/components/ui/Icon";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { OCCASION_EVENT } from "@/components/ui/occasionEvents";

/**
 * Cream fields with a light border, rounded corners and a line icon on the left; a saffron border and a soft saffron ring
 * when focused. A field the browser autofills keeps these colours (its own pale blue background is held off by a very
 * long background transition).
 */
const base =
  "peer w-full appearance-none rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-bg-main)] pl-11 pr-4 font-sans text-[0.95rem] font-medium text-[var(--color-espresso)] outline-none transition-[background-color,border-color,box-shadow] placeholder:text-[var(--color-text-muted)] hover:border-[var(--color-saffron)] focus:border-[var(--color-saffron)] focus:bg-[var(--color-white)] focus:shadow-[0_0_0_4px_var(--color-saffron-ring)] lg:rounded-[1rem] lg:border-[0.0625rem] lg:pl-[4.4rem] lg:pr-[1.6rem] lg:text-[1.35rem] lg:focus:shadow-[0_0_0_0.3rem_var(--color-saffron-ring)] [&:-webkit-autofill]:[-webkit-text-fill-color:var(--color-espresso)] [&:-webkit-autofill]:[transition:background-color_600000s_0s,border-color_150ms,box-shadow_150ms]";
const field = `${base} h-12 lg:h-[4rem]`;
const iconClass =
  "pointer-events-none absolute left-4 size-[1.15rem] text-[var(--color-text-muted)] transition-colors peer-focus:text-[var(--color-saffron-deep)] lg:left-[1.5rem] lg:size-[1.7rem]";
/** muted text in a list (and in an empty date) until a choice is made */
const selectClass = `${field} pr-10 has-[option[value='']:checked]:text-[var(--color-text-muted)] lg:pr-[4rem]`;
const arrowClass = "pointer-events-none absolute right-4 size-4 text-[var(--color-text-muted)] lg:right-[1.5rem] lg:size-[1.4rem]";

type FieldProps = {
  name: string;
  field: FormField;
  type?: string;
  autoComplete?: string;
  /** across both columns from 640px up (the e-mail, so a long address fits) */
  wide?: boolean;
};

const Field = ({ name, field: data, type = "text", autoComplete, wide = false }: FieldProps) => (
  <label className={`relative flex items-center ${wide ? "sm:col-span-2" : ""}`}>
    <span className="sr-only">{data.placeholder}</span>
    <input name={name} type={type} required placeholder={data.placeholder} autoComplete={autoComplete} className={field} />
    <Icon name={data.icon} className={iconClass} />
  </label>
);

type ChoiceProps = {
  name: string;
  field: FormField;
  options: string[];
};

/** A required list with its icon on the left and an arrow on the right */
const Choice = ({ name, field: data, options }: ChoiceProps) => (
  <label className="relative flex items-center">
    <span className="sr-only">{data.placeholder}</span>
    <select name={name} required defaultValue="" className={selectClass}>
      <option value="" disabled>
        {data.placeholder}
      </option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <Icon name={data.icon} className={iconClass} />
    <Icon name="PiCaretDownBold" className={arrowClass} />
  </label>
);

/**
 * The "Occasion" list (the events first, then the other occasions). An event card's link picks its event here (one
 * window event). It lives inside the form, so it starts empty again when the form is cleared after a send.
 */
const OccasionChoice = ({ field: data, options }: { field: FormField; options: string[] }) => {
  const [occasion, setOccasion] = useState("");

  useEffect(() => {
    const onChoose = (event: Event) => setOccasion((event as CustomEvent<string>).detail);
    window.addEventListener(OCCASION_EVENT, onChoose);
    return () => window.removeEventListener(OCCASION_EVENT, onChoose);
  }, []);

  return (
    <label className="relative flex items-center">
      <span className="sr-only">{data.placeholder}</span>
      <select name="occasion" value={occasion} onChange={(event) => setOccasion(event.target.value)} className={selectClass}>
        <option value="">{data.placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <Icon name={data.icon} className={iconClass} />
      <Icon name="PiCaretDownBold" className={arrowClass} />
    </label>
  );
};

/** The booking form (`events` start its "Occasion" list); dummy submit with a thank-you message in place of the button */
export const BookingForm = ({ data, events }: { data: BookingFormData; events: EventItem[] }) => {
  const submit = useDummySubmit();
  const { fields } = data;

  // remounting the form (via key) after each send clears every field
  return (
    <form
      key={submit.round}
      onSubmit={submit.onSubmit}
      onInput={submit.onInput}
      aria-busy={submit.sending}
      className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-3.5 lg:mt-[2rem] lg:gap-[1.1rem]"
    >
      <Field name="name" field={fields.name} autoComplete="name" />
      <Field name="phone" type="tel" field={fields.phone} autoComplete="tel" />
      <Field name="email" type="email" field={fields.email} autoComplete="email" wide />
      <label className="relative flex items-center">
        <span className="sr-only">{fields.date.placeholder}</span>
        <input name="date" type="date" required className={`${field} [&::-webkit-calendar-picker-indicator]:opacity-60`} />
        <Icon name={fields.date.icon} className={iconClass} />
      </label>
      <Choice name="time" field={fields.time} options={data.timeOptions} />
      <Choice name="guests" field={fields.guests} options={data.guestOptions} />
      <OccasionChoice field={fields.occasion} options={[...events.map((event) => event.title), ...data.occasionOptions]} />

      <label className="relative flex sm:col-span-2">
        <span className="sr-only">{fields.message.placeholder}</span>
        <textarea name="message" rows={2} placeholder={fields.message.placeholder} className={`${base} h-24 resize-y py-3 lg:h-[6.4rem] lg:py-[1.1rem]`} />
        <Icon name={fields.message.icon} className={`${iconClass} top-3.5 lg:top-[1.3rem]`} />
      </label>

      {submit.showMessage ? (
        <FormSuccess
          name={submit.name}
          title={data.successTitle}
          message={data.success}
          leaving={submit.status === "leaving"}
          visibleFor={submit.visibleFor}
          onClose={submit.dismiss}
          closeLabel={data.closeLabel}
          className="sm:col-span-2 lg:mt-[0.6rem]"
        />
      ) : (
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:mt-[0.6rem] lg:gap-[2rem]">
          <button type="submit" disabled={submit.sending} className={`${buttonClass} ${buttonSize} w-full sm:w-auto`}>
            {submit.sending ? (
              <>
                <Spinner className="size-5 lg:size-[1.6rem]" />
                {data.sending}
              </>
            ) : (
              <>
                {data.button}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-[1.1rem] lg:size-[1.5rem]`} />
              </>
            )}
          </button>
          <p className="flex items-center justify-center gap-1.5 font-sans text-[0.82rem] text-[var(--color-text-muted)] sm:justify-start lg:gap-[0.6rem] lg:text-[1.2rem]">
            <Icon name="PiPhone" className="size-4 text-[var(--color-saffron-deep)] lg:size-[1.4rem]" />
            {data.note}
          </p>
        </div>
      )}
    </form>
  );
};
