import { Icon } from "@/components/ui/Icon";
import { fill } from "@/components/ui/text";

type FormSuccessProps = {
  name: string;
  title: string;
  message: string;
  leaving: boolean;
  visibleFor: number;
  onClose: () => void;
  closeLabel: string;
  className: string;
};

/** Thank-you card shown after a (dummy) booking, on pale saffron with a saffron check; fades out on its own */
export const FormSuccess = ({ name, title, message, leaving, visibleFor, onClose, closeLabel, className }: FormSuccessProps) => {
  // without a name the ", {name}" part is dropped: "Thank you, {name}!" → "Thank you!"
  const heading = fill(name ? title : title.replace(", {name}", ""), { name });

  return (
    <div
      role="status"
      aria-live="polite"
      className={`relative overflow-hidden rounded-2xl bg-[var(--color-saffron-soft)] py-4 pl-4 pr-11 transition-[opacity,transform] ease-[ease] starting:translate-y-2 starting:opacity-0 lg:rounded-[1.2rem] lg:py-[1.6rem] lg:pl-[1.8rem] lg:pr-[4.2rem] ${
        // fades in when shown; fades out (duration = fadeFor in useDummySubmit) before it is removed
        leaving ? "-translate-y-1.5 opacity-0 duration-[400ms]" : "duration-[450ms]"
      } ${className}`}
    >
      <div className="flex items-start gap-3 lg:gap-[1.2rem]">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--color-saffron)] text-[var(--color-espresso)] lg:size-[3rem]">
          <Icon name="PiCheckBold" className="size-[1.1rem] lg:size-[1.5rem]" />
        </span>
        <div>
          <p className="font-display text-lg font-medium text-[var(--color-espresso)] lg:text-[1.7rem]">{heading}</p>
          <p className="mt-0.5 font-sans text-sm text-[var(--color-text-soft)] lg:mt-[0.3rem] lg:text-[1.25rem] lg:leading-[1.9rem]">{message}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full text-[var(--color-espresso)] transition-colors hover:bg-[var(--color-espresso)] hover:text-[var(--color-cream)] lg:right-[1rem] lg:top-[1rem] lg:size-[2.4rem]"
      >
        <Icon name="PiXBold" className="size-4 lg:size-[1.3rem]" />
      </button>
      {/* time left before the message closes itself */}
      <span
        className="absolute bottom-0 left-0 h-[0.1875rem] w-0 bg-[var(--color-saffron)] transition-[width] ease-linear starting:w-full"
        style={{ transitionDuration: `${visibleFor}ms` }}
        aria-hidden="true"
      />
    </div>
  );
};

/** small spinner for the submit button while the dummy request runs */
export const Spinner = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={`animate-spin ${className}`} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
