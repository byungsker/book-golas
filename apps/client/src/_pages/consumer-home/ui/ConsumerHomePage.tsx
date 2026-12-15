import { redirect } from "next/navigation";
import { getHomeBookListView } from "@/widgets/home-book-list";
import type { AppLocale } from "@/shared/config";
import { isConsumerLocale } from "@/shared/routing";
import { ConsumerHomeClient } from "./ConsumerHomeClient";

type ConsumerHomePageProps = {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ view?: string | string[] }>;
};

export async function ConsumerHomePage({
  params,
  searchParams,
}: ConsumerHomePageProps) {
  const { locale: rawLocale } = await params;
  if (!isConsumerLocale(rawLocale)) redirect("/ko/auth/sign-in");

  const locale: AppLocale = rawLocale;
  const rawView = (await searchParams)?.view;
  const requestedView = Array.isArray(rawView) ? rawView[0] : rawView;
  const view = getHomeBookListView(requestedView);
  return <ConsumerHomeClient locale={locale} view={view} />;
}
