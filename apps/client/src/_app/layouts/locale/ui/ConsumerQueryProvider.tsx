"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { CONSUMER_QUERY_GC_TIME, CONSUMER_QUERY_STALE_TIME } from "@/shared/api";
import { supabase } from "@/shared/api/supabase";

export function ConsumerQueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: CONSUMER_QUERY_STALE_TIME,
        gcTime: CONSUMER_QUERY_GC_TIME,
        retry: 1,
        refetchOnWindowFocus: false,
      },
      mutations: { retry: false },
    },
  }));

  useEffect(() => {
    let previousUserId: string | null | undefined;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      const userId = session?.user.id ?? null;
      if (event === "SIGNED_OUT" || (previousUserId !== undefined && previousUserId !== userId)) {
        queryClient.clear();
      }
      previousUserId = userId;
    });

    return () => subscription.unsubscribe();
  }, [queryClient]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
