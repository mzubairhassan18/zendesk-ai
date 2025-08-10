"use client";

import { useEffect, useState } from "react";
import { ZenYCApp } from "@/components/ZenYCApp";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { AppState, SetAppState } from "@/types";

export default function Home() {
  const [appState, setAppState] = useState<AppState>({
    ticket: null,
    user: null,
    posts: [],
    replyDraft: null,
    loading: true,
    error: null,
    tone: "friendly",
  });

  return (
    <main className="min-h-screen bg-background">
      <ErrorBoundary>
        <ZenYCApp appState={appState} setAppState={setAppState} />
      </ErrorBoundary>
    </main>
  );
}
