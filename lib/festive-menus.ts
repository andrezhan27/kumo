import type { Language } from "@/lib/content";

// Schedule and per-person prices for KUMO's 2026–27 festive period.
export const christmasEve = { date: "2026-12-24", occasion: "christmasEve", lunch: null, dinner: null } as const;
export const newYearsEve = { date: "2026-12-31", occasion: "newYearsEve", lunch: 31, dinner: 55 } as const;

export const festiveMenus = [
  christmasEve,
  { date: "2026-12-25", occasion: "christmasDay", lunch: 55, dinner: 55 },
  newYearsEve,
  { date: "2027-01-01", occasion: "newYearsDay", lunch: 55, dinner: 55 },
] as const;

export const priceLocales = { fr: "fr-BE", en: "en-GB", nl: "nl-BE" } as const;

export function formatDiningPrice(value: number, language: Language) {
  return new Intl.NumberFormat(priceLocales[language], {
    style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);
}

export const festivePricingCopy = {
  fr: {
    festiveTab: "Menus des fêtes",
    regularTab: "Tarifs habituels",
    datesNote: "Tarifs par personne. Pour les dates qui ne figurent pas ci-dessous, les tarifs habituels s’appliquent.",
    closedAllDay: "Fermé toute la journée",
    dinnerAsUsual: "Dîner aux horaires habituels",
    publicHoliday: "Formule week-end · Jour férié",
    occasions: {
      christmasEve: "Réveillon de Noël",
      christmasDay: "Jour de Noël",
      newYearsEve: "Réveillon du Nouvel An",
      newYearsDay: "Jour de l’an",
    },
  },
  en: {
    festiveTab: "Festive menus",
    regularTab: "Regular pricing",
    datesNote: "Prices are per person. Regular pricing applies on dates outside this schedule.",
    closedAllDay: "Closed all day",
    dinnerAsUsual: "Dinner as usual",
    publicHoliday: "Weekend menu · Public holiday",
    occasions: {
      christmasEve: "Christmas Eve",
      christmasDay: "Christmas Day",
      newYearsEve: "New Year’s Eve",
      newYearsDay: "New Year’s Day",
    },
  },
  nl: {
    festiveTab: "Feestmenu’s",
    regularTab: "Gebruikelijke prijzen",
    datesNote: "Prijzen per persoon. Op andere datums gelden de gebruikelijke prijzen.",
    closedAllDay: "De hele dag gesloten",
    dinnerAsUsual: "Diner op de gebruikelijke tijden",
    publicHoliday: "Weekendmenu · Feestdag",
    occasions: {
      christmasEve: "Kerstavond",
      christmasDay: "Kerstdag",
      newYearsEve: "Oudejaarsavond",
      newYearsDay: "Nieuwjaarsdag",
    },
  },
};
