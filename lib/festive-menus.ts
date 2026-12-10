// Prices per person from KUMO's 2026–27 festive menus.
export const festiveMenus = [
  { date: "2026-12-24", occasion: "christmasEve", lunch: 31, dinner: 75 },
  { date: "2026-12-25", occasion: "christmasDay", lunch: 55, dinner: 55 },
  { date: "2026-12-31", occasion: "newYearsEve", lunch: 31, dinner: 85 },
  { date: "2027-01-01", occasion: "newYearsDay", lunch: 55, dinner: 55 },
] as const;

export const festivePricingCopy = {
  fr: {
    festiveTab: "Menus des fêtes",
    regularTab: "Tarifs habituels",
    datesNote: "Tarifs par personne pour les quatre dates ci-dessous. Pour les autres dates, consultez les tarifs habituels.",
    usualLunch: "Formule habituelle",
    specialDinner: "Formule spéciale",
    publicHoliday: "Formule week-end · Jour férié",
    exclusiveDishes: "Nouveaux plats en exclusivité",
    occasions: {
      christmasEve: { title: "Réveillon de Noël", dessert: "Dessert de Noël inclus" },
      christmasDay: { title: "Jour de Noël", dessert: null },
      newYearsEve: { title: "Réveillon du Nouvel An", dessert: "Dessert du Nouvel An inclus" },
      newYearsDay: { title: "Jour de l’an", dessert: null },
    },
  },
  en: {
    festiveTab: "Festive menus",
    regularTab: "Regular pricing",
    datesNote: "Prices are per person for the four dates below. See Regular pricing for all other dates.",
    usualLunch: "Regular lunch menu",
    specialDinner: "Special dinner menu",
    publicHoliday: "Weekend menu · Public holiday",
    exclusiveDishes: "Exclusive new dishes",
    occasions: {
      christmasEve: { title: "Christmas Eve", dessert: "Christmas dessert included" },
      christmasDay: { title: "Christmas Day", dessert: null },
      newYearsEve: { title: "New Year’s Eve", dessert: "New Year’s dessert included" },
      newYearsDay: { title: "New Year’s Day", dessert: null },
    },
  },
  nl: {
    festiveTab: "Feestmenu’s",
    regularTab: "Gebruikelijke prijzen",
    datesNote: "Prijzen per persoon voor de vier onderstaande datums. Bekijk de gebruikelijke prijzen voor alle andere datums.",
    usualLunch: "Gebruikelijk lunchmenu",
    specialDinner: "Speciaal dinermenu",
    publicHoliday: "Weekendmenu · Feestdag",
    exclusiveDishes: "Exclusieve nieuwe gerechten",
    occasions: {
      christmasEve: { title: "Kerstavond", dessert: "Kerstdessert inbegrepen" },
      christmasDay: { title: "Kerstdag", dessert: null },
      newYearsEve: { title: "Oudejaarsavond", dessert: "Nieuwjaarsdessert inbegrepen" },
      newYearsDay: { title: "Nieuwjaarsdag", dessert: null },
    },
  },
};
