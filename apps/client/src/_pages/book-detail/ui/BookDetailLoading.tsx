import { getTranslations } from "next-intl/server";

export default async function BookDetailLoading() {
  const t = await getTranslations("consumer");

  return (
    <main className="mesh-gradient min-h-screen px-4 py-12 sm:px-6" aria-busy="true" data-route-state="pending">
      <div className="mx-auto max-w-3xl">
        <span className="sr-only" role="status">{t("states.loading")}</span>
        <div aria-hidden="true" className="mt-8 h-[34rem] animate-pulse rounded-3xl border border-white/10 bg-white/[0.04] motion-reduce:animate-none" />
      </div>
    </main>
  );
}
