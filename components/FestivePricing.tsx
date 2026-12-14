"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { restaurantInfo, type Language } from "@/lib/content";
import { christmasEve, festiveMenus, festivePricingCopy, formatDiningPrice, newYearsEve, priceLocales } from "@/lib/festive-menus";

function FestiveDate({ date, language, showYear = false }: { date: string; language: Language; showYear?: boolean }) {
  const label = new Intl.DateTimeFormat(priceLocales[language], {
    day: "numeric", month: "long", year: showYear ? "numeric" : undefined, timeZone: "UTC",
  }).format(new Date(date));

  return <time dateTime={date}>{language === "fr" ? label.replace(/^1 /, "1er ") : label}</time>;
}

export function FestivePricing() {
  const { t, language } = useLanguage();
  const copy = festivePricingCopy[language];

  return (
    <>
      <p className="mt-5 max-w-2xl text-base leading-7 text-ink-muted">{copy.datesNote}</p>
      <div className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 sm:gap-5">
        {festiveMenus.map(({ date, occasion, lunch, dinner }) => (
          <article aria-labelledby={`festive-${date}`} className="min-w-0 rounded-[0.875rem] border border-gold/35 bg-linear-to-br from-[#20170d] to-[#0d0a07] p-5 sm:p-6" key={date}>
            <h3 className="text-xl leading-tight font-medium tracking-tight text-gold sm:text-2xl" id={`festive-${date}`}>
              <FestiveDate date={date} language={language} showYear />
            </h3>
            <p className="mt-1 text-sm leading-6 text-ink">{copy.occasions[occasion]}</p>
            {lunch === null ? (
              <p className="mt-4 border-t border-gold/25 pt-4 text-2xl font-medium tracking-tight text-gold sm:text-3xl">{copy.closedAllDay}</p>
            ) : (
              <>
                <dl className="mt-4 grid grid-cols-2 divide-x divide-gold/25 border-t border-gold/25 pt-4">
                  <div className="min-w-0 pr-3 sm:pr-4">
                    <dt className="text-sm font-semibold text-ink-muted">{t.pricing.lunch}</dt>
                    <dd className="mt-1 text-2xl font-medium tracking-tight text-ink sm:text-3xl">{formatDiningPrice(lunch, language)}</dd>
                  </div>
                  <div className="min-w-0 pl-3 sm:pl-4">
                    <dt className="text-sm font-semibold text-ink-muted">{t.pricing.dinner}</dt>
                    <dd className="mt-1 text-2xl font-medium tracking-tight text-ink sm:text-3xl">{formatDiningPrice(dinner, language)}</dd>
                  </div>
                </dl>
                <p className="mt-4 border-t border-gold/25 pt-3 text-sm leading-6 text-ink-muted">
                  {occasion === "newYearsEve" ? copy.dinnerAsUsual : copy.publicHoliday}
                </p>
              </>
            )}
          </article>
        ))}
      </div>
    </>
  );
}

export function FestiveBookingNotice() {
  const { t, language } = useLanguage();
  const copy = festivePricingCopy[language];

  return (
    <aside aria-label={copy.festiveTab} className="shrink-0 border-b border-gold/25 bg-night px-4 py-2 text-sm leading-5 text-ink">
      <ul className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-1">
        <li><strong className="text-gold"><FestiveDate date={christmasEve.date} language={language} /></strong> · {copy.closedAllDay}</li>
        <li>
          <strong className="text-gold"><FestiveDate date={newYearsEve.date} language={language} /></strong> · {copy.dinnerAsUsual} ({restaurantInfo.hours.dinner}) · {formatDiningPrice(newYearsEve.dinner, language)} {t.pricing.perPerson}
        </li>
      </ul>
    </aside>
  );
}
