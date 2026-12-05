/** An event card's link sends its event to the booking form (one window event), which picks it in its "Occasion" list */
export const OCCASION_EVENT = "savoura:occasion";

/** Picks the event in the booking form (the link itself scrolls down to the form) */
export const chooseOccasion = (occasion: string) => {
  window.dispatchEvent(new CustomEvent<string>(OCCASION_EVENT, { detail: occasion }));
};
