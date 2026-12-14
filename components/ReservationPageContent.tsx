"use client";

import { FestiveBookingNotice } from "@/components/FestivePricing";
import { Navbar } from "@/components/Navbar";
import { useLanguage } from "@/components/LanguageProvider";
import { restaurantInfo, reservationSlug } from "@/lib/content";

export function ReservationPageContent() {
  const { t } = useLanguage();

  return (
    <>
      <Navbar />
      <main className="fixed inset-0 flex flex-col overflow-hidden overscroll-none bg-background pt-16" id="main-content">
        <h1 className="sr-only">{t.reservation.title}</h1>
        <FestiveBookingNotice />
        <iframe name="kumo-reservation" className="block min-h-0 w-full flex-1 border-0 bg-background" data-restaurant-slug={reservationSlug} loading="eager" src={restaurantInfo.reservationWidgetUrl} title={t.reservation.iframeTitle} />
      </main>
    </>
  );
}
