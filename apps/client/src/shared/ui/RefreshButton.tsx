"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { ConsumerButton } from "./BLabPrimitives";

export function RefreshButton({ onRefresh }: { onRefresh?: () => void } = {}) {
  const router = useRouter();
  const t = useTranslations("consumer");

  return (
    <ConsumerButton
      type="button"
      variant="secondary"
      onClick={onRefresh ?? (() => router.refresh())}
    >
      {t("home.refresh")}
    </ConsumerButton>
  );
}
