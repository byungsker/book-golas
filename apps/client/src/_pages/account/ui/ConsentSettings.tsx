"use client";

import { useState } from "react";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { CircleAlert } from "lucide-react";
import {
  ConsumerButton,
  ConsumerCard,
  ConsumerErrorState,
  ConsumerLoadingState,
} from "@/shared/ui";
import { consumerQueryKeys, requestConsumerApi, useConsumerMutation } from "@/shared/api";

const consentKinds = ["notifications", "camera", "share", "ocr"] as const;
type ConsentKind = (typeof consentKinds)[number];
type ConsentStatus = "required" | "granted" | "denied";

type ConsentState = Record<ConsentKind, ConsentStatus>;

const initialState: ConsentState = {
  notifications: "required",
  camera: "required",
  share: "required",
  ocr: "required",
};

export function ConsentSettings() {
  const t = useTranslations("consumer.consent");
  const queryClient = useQueryClient();
  const consentQuery = useQuery({
    queryKey: consumerQueryKeys.consent,
    queryFn: async ({ signal }) => {
      const response = await requestConsumerApi({
        url: "/api/consumer/consent",
        init: { headers: { Accept: "application/json" }, cache: "no-store" },
      }, signal);
      if (!response.ok) throw new Error("load");
      const body = response.body;
      if (!body || typeof body !== "object" || !Array.isArray((body as { consents?: unknown }).consents)) {
        throw new Error("load");
      }
      const next = { ...initialState };
      for (const value of (body as { consents: unknown[] }).consents) {
        if (!value || typeof value !== "object") continue;
        const record = value as { kind?: unknown; status?: unknown };
        if (consentKinds.includes(record.kind as ConsentKind) && (record.status === "granted" || record.status === "denied")) {
          next[record.kind as ConsentKind] = record.status;
        }
      }
      return next;
    },
  });
  const consentMutation = useConsumerMutation();
  const consents = consentQuery.data ?? initialState;
  const isLoading = consentQuery.isPending;
  const [pendingKind, setPendingKind] = useState<ConsentKind | null>(null);
  const [errorKey, setErrorKey] = useState<"load" | "save" | "offline" | null>(null);
  const visibleErrorKey = errorKey ?? (consentQuery.isError ? (typeof navigator !== "undefined" && !navigator.onLine ? "offline" : "load") : null);

  async function updateConsent(kind: ConsentKind) {
    if (!window.navigator.onLine) {
      setErrorKey("offline");
      return;
    }

    const status: Exclude<ConsentStatus, "required"> = consents[kind] === "granted" ? "denied" : "granted";
    setPendingKind(kind);
    setErrorKey(null);
    try {
      const response = await consentMutation.mutateAsync({
        url: "/api/consumer/consent",
        init: {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ kind, status, version: "2026-09" }),
        },
      });
      if (!response.ok) throw new Error("save");
      queryClient.setQueryData<ConsentState>(consumerQueryKeys.consent, (current) => ({ ...(current ?? initialState), [kind]: status }));
    } catch {
      setErrorKey(window.navigator.onLine ? "save" : "offline");
    } finally {
      setPendingKind(null);
    }
  }

  if (isLoading) {
    return <ConsumerLoadingState label={t("loading")} />;
  }

  return (
    <div className="space-y-4" aria-busy={pendingKind !== null}>
      {visibleErrorKey ? (
        <ConsumerCard role="alert">
          <ConsumerErrorState
            title={t("errorTitle")}
            message={t(`errors.${visibleErrorKey}`)}
            icon={<CircleAlert aria-hidden="true" />}
          />
        </ConsumerCard>
      ) : null}
      {consentKinds.map((kind) => {
        const status = consents[kind];
        const enabled = status === "granted";
        return (
          <ConsumerCard key={kind} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-[var(--blab-text-primary)]">{t(`kinds.${kind}.title`)}</h2>
              <p className="mt-1 text-sm leading-6 text-[var(--blab-text-tertiary)]">{t(`kinds.${kind}.description`)}</p>
              <p className="mt-2 text-xs text-[var(--blab-text-tertiary)]">{t(`status.${status}`)}</p>
            </div>
            <ConsumerButton
              type="button"
              variant={enabled ? "secondary" : "primary"}
              onClick={() => void updateConsent(kind)}
              disabled={pendingKind !== null}
              loading={pendingKind === kind}
              loadingLabel={t("saving")}
            >
              {enabled ? t("deny") : t("grant")}
            </ConsumerButton>
          </ConsumerCard>
        );
      })}
    </div>
  );
}
