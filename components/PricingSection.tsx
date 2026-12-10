"use client";

import { useState, type KeyboardEvent } from "react";
import { HowItWorks } from "@/components/HowItWorks";
import { CloudOrnament } from "@/components/CloudOrnament";
import { useLanguage } from "@/components/LanguageProvider";
import { childrenMenu, diningFormulas, diningPrices, restaurantInfo } from "@/lib/content";
import { festiveMenus, festivePricingCopy } from "@/lib/festive-menus";

const priceLocales = { fr: "fr-BE", en: "en-GB", nl: "nl-BE" } as const;
const pricingTabs = ["festive", "regular"] as const;
type PricingTab = (typeof pricingTabs)[number];

// Background colors sampled from the corresponding cards in the owner's brochure photo.
const pricingCardColors = {
  weekdayLunch: "#dedccf",
  saturdayLunch: "#dbd0b4",
  weekdayDinner: "#efd6ae",
  weekendHolidays: "#d7bdac",
} as const;

export function PricingSection() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<PricingTab>("festive");
  const festiveCopy = festivePricingCopy[language];
  const labels = { festive: festiveCopy.festiveTab, regular: festiveCopy.regularTab };
  const formatPrice = (value: number) => new Intl.NumberFormat(priceLocales[language], {
    style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value);

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, tab: PricingTab) {
    let nextTab: PricingTab;
    switch (event.key) {
      case "Home":
        nextTab = "festive";
        break;
      case "End":
        nextTab = "regular";
        break;
      case "ArrowLeft":
      case "ArrowRight":
        nextTab = tab === "festive" ? "regular" : "festive";
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveTab(nextTab);
    document.getElementById(`pricing-tab-${nextTab}`)?.focus();
  }

  return (
    <section aria-labelledby="pricing-heading" className="cloud-accent-section bg-background py-16 text-ink md:py-20" id="pricing">
      <CloudOrnament className="cloud-ornament--pricing" />
      <div className="section-shell max-w-5xl">
        <p className="brand-eyebrow label-caps text-gold">{t.howItWorks.eyebrow}</p>
        <h2 className="display-heading mt-4 text-4xl leading-[1.1] text-gold sm:text-5xl lg:text-6xl" id="pricing-heading">{t.pricing.title}</h2>
        <div aria-labelledby="pricing-heading" className="mt-7 grid w-full grid-cols-2 gap-1 rounded-xl border border-line/75 bg-night p-1 sm:w-fit" role="tablist">
          {pricingTabs.map(tab => (
            <button
              aria-controls={`pricing-panel-${tab}`}
              aria-selected={activeTab === tab}
              className="min-h-11 rounded-lg px-3 py-2 text-sm leading-5 font-semibold text-ink-muted outline-offset-2 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-gold aria-selected:bg-gold aria-selected:text-night sm:px-5"
              id={`pricing-tab-${tab}`}
              key={tab}
              onClick={() => setActiveTab(tab)}
              onKeyDown={event => handleTabKey(event, tab)}
              role="tab"
              tabIndex={activeTab === tab ? 0 : -1}
              type="button"
            >
              {labels[tab]}
            </button>
          ))}
        </div>
        <div aria-labelledby="pricing-tab-festive" className="outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold" hidden={activeTab !== "festive"} id="pricing-panel-festive" role="tabpanel" tabIndex={0}>
          <FestivePricing formatPrice={formatPrice} />
        </div>
        <div aria-labelledby="pricing-tab-regular" className="outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold" hidden={activeTab !== "regular"} id="pricing-panel-regular" role="tabpanel" tabIndex={0}>
          <RegularPricing formatPrice={formatPrice} />
        </div>
      </div>
    </section>
  );
}

function FestivePricing({ formatPrice }: { formatPrice: (value: number) => string }) {
  const { t, language, localizeHref } = useLanguage();
  const copy = festivePricingCopy[language];
  const formatDate = new Intl.DateTimeFormat(priceLocales[language], {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });

  return (
    <>
      <p className="mt-5 max-w-2xl text-base leading-7 text-ink-muted">{copy.datesNote}</p>
      <div className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 sm:gap-5">
        {festiveMenus.map(({ date, occasion, lunch, dinner }) => {
          const { title, dessert } = copy.occasions[occasion];
          const dateLabel = formatDate.format(new Date(date));
          return (
            <article aria-labelledby={`festive-${date}`} className="min-w-0 rounded-[0.875rem] border border-gold/35 bg-linear-to-br from-[#20170d] to-[#0d0a07] p-5 sm:p-6" key={date}>
              <h3 className="text-xl leading-tight font-medium tracking-tight text-gold sm:text-2xl" id={`festive-${date}`}>
                <time dateTime={date}>{language === "fr" ? dateLabel.replace(/^1 /, "1er ") : dateLabel}</time>
              </h3>
              <p className="mt-1 text-sm leading-6 text-ink">{title}</p>
              <dl className="mt-4 grid grid-cols-2 divide-x divide-gold/25 border-t border-gold/25 pt-4">
                <div className="min-w-0 pr-3 sm:pr-4">
                  <dt className="text-sm font-semibold text-ink-muted">{t.pricing.lunch}</dt>
                  <dd className="mt-1 text-2xl font-medium tracking-tight text-ink sm:text-3xl">{formatPrice(lunch)}</dd>
                  {dessert && <dd className="mt-1 text-sm leading-5 text-ink-muted">{copy.usualLunch}</dd>}
                </div>
                <div className="min-w-0 pl-3 sm:pl-4">
                  <dt className="text-sm font-semibold text-ink-muted">{t.pricing.dinner}</dt>
                  <dd className={`mt-1 text-2xl font-medium tracking-tight sm:text-3xl ${dessert ? "text-gold" : "text-ink"}`}>{formatPrice(dinner)}</dd>
                  {dessert && <dd className="mt-1 text-sm leading-5 text-ink-muted">{copy.specialDinner}</dd>}
                </div>
              </dl>
              {dessert ? (
                <p className="mt-4 border-t border-gold/25 pt-3 text-sm leading-6 text-ink">
                  <span className="block font-semibold text-gold">{t.pricing.dinner} · {dessert}</span>
                  <span className="block text-ink-muted">{copy.exclusiveDishes}</span>
                </p>
              ) : (
                <p className="mt-4 border-t border-gold/25 pt-3 text-sm leading-6 text-ink-muted">{copy.publicHoliday}</p>
              )}
            </article>
          );
        })}
      </div>
      <a className="mt-6 inline-flex min-h-11 items-center rounded-lg border border-gold/60 px-5 py-2 text-sm font-semibold text-gold outline-offset-2 transition-colors hover:bg-gold hover:text-night focus-visible:outline-2 focus-visible:outline-gold" href={localizeHref("/reservation")}>{t.nav.book}</a>
    </>
  );
}

function RegularPricing({ formatPrice }: { formatPrice: (value: number) => string }) {
  const { t } = useLanguage();
  const copy = t.pricing;

  return (
    <>
      <p className="mt-5 max-w-2xl text-base leading-7 text-ink-muted">{copy.description}</p>
      <div className="mt-8 grid items-stretch gap-4 sm:grid-cols-2 sm:gap-5">
        {diningPrices.map(prices => {
          const formula = copy.formulas[prices.id];
          const rules = diningFormulas[prices.formula === "lunch" ? 0 : 1];
          const isWeekend = prices.id === "weekendHolidays";
          return (
            <article aria-labelledby={`price-${prices.id}`} className="pricing-card flex min-w-0 flex-col rounded-lg border border-line/30 p-5 sm:p-6" key={prices.id} style={{ backgroundColor: pricingCardColors[prices.id] }}>
              <h3 className="text-xl font-medium tracking-tight text-gold" id={`price-${prices.id}`}>{formula.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-ink-muted">{formula.detail}</p>
              <dl className="mt-5" data-prices>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-sm">{copy.adult}<span className="mt-1 block text-xs text-ink-muted">{copy.perPerson}</span></dt>
                  <dd className="shrink-0 text-4xl font-medium tracking-tight text-gold">{formatPrice(prices.adult)}</dd>
                </div>
              </dl>
              <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-line/50 py-4" data-adult-rules>
                {[
                  { label: copy.orders, value: rules.orders },
                  { label: copy.dishes, value: rules.dishesPerOrder },
                  { label: copy.wait, value: `${rules.waitMinutes} min${isWeekend ? '*' : ''}` },
                ].map(rule => <div className="flex flex-col-reverse justify-end gap-2" key={rule.label}>
                  <dt className="text-[11px] leading-5 text-ink-muted sm:text-xs">{rule.label}</dt>
                  <dd className="text-xl font-medium tracking-tight sm:text-2xl">{rule.value}</dd>
                </div>)}
              </dl>
              {isWeekend && <p className="mt-3 text-xs leading-5 text-ink-muted">* {copy.weekendWait}</p>}
              <div className="mt-5 border-t border-line/50 pt-4">
                <dl data-prices>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-sm text-gold">{copy.children}</dt>
                    <dd className="shrink-0 text-2xl font-medium tracking-tight text-gold">{formatPrice(prices.child)}</dd>
                  </div>
                </dl>
                <p className="mt-2 text-xs leading-6 text-ink-muted">{childrenMenu.minAge}–{childrenMenu.maxAge} {copy.ageUnit} · {childrenMenu.orders} {copy.childrenOrders} · {childrenMenu.dishesPerOrder} {copy.childrenDishes}</p>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs leading-6 text-ink-muted sm:text-sm">
        <p>{copy.lunch} · {restaurantInfo.hours.lunch}</p>
        <p>{copy.sundayLunch} · {restaurantInfo.hours.sundayLunch}</p>
        <p>{copy.dinner} · {restaurantInfo.hours.dinner}</p>
      </div>
      <p className="mt-4 text-sm font-semibold text-gold">{copy.exclusions}</p>
      <p className="mt-2 max-w-3xl text-xs leading-6 text-ink-muted sm:text-sm">{copy.note}</p>
      <HowItWorks />
    </>
  );
}
