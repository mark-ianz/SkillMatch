"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { DEMO_ADMIN_COMPANIES, DEMO_POSTS, DEMO_REACTIONS } from "../demo-fixtures";

/**
 * Isolated react-query cache pre-filled with example data, so real components
 * that read queries (reactions, saved items) render without network calls.
 */
export default function MockQueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => {
    const qc = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: Infinity,
          gcTime: Infinity,
          retry: false,
          refetchOnMount: false,
          refetchOnWindowFocus: false,
          refetchOnReconnect: false,
        },
      },
    });
    for (const post of DEMO_POSTS) {
      const r = DEMO_REACTIONS[post.post_id];
      if (r) qc.setQueryData(["reactions", post.post_id], r);
    }
    qc.setQueryData(["saved-posts"], []);
    qc.setQueryData(["saved-companies"], []);
    qc.setQueryData(["saved-jobs"], []);
    qc.setQueryData(["admin-companies", "all"], DEMO_ADMIN_COMPANIES);
    return qc;
  });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
