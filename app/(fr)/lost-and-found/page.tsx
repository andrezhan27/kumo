import { LostAndFoundPage } from "@/components/LostAndFoundPage";
import { lostAndFoundHref } from "@/lib/lost-and-found";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("fr", lostAndFoundHref);

export default function Page() {
  return <LostAndFoundPage />;
}
