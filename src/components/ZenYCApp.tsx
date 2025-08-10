"use client";

import React, { useEffect } from "react";
import { AppState, SetAppState } from "@/types";
import { zendeskClient } from "@/services/zendeskClient";
import { apiService } from "@/services/api";
import { replyGenerator } from "@/services/replyGenerator";
import { TicketInfo } from "./TicketInfo";
import { CustomerInfo } from "./CustomerInfo";
import { PostsList } from "./PostsList";
import { ReplyDraft } from "./ReplyDraft";
import { ActionButtons } from "./ActionButtons";
import { Skeleton } from "./ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Toast } from "./ui/toast";

interface ZenYCAppProps {
  appState: AppState;
  setAppState: SetAppState;
}

export function ZenYCApp({ appState, setAppState }: ZenYCAppProps) {
  const { ticket, user, posts, replyDraft, loading, error, tone } = appState;
  const [toast, setToast] = React.useState<{
    message: string;
    type: "success" | "error" | "info";
  } | null>(null);
  const [regenerating, setRegenerating] = React.useState(false);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      setAppState((prev) => ({ ...prev, loading: true, error: null }));

      // Get ticket data from Zendesk
      const ticketData = await zendeskClient.getTicketData();
      if (!ticketData) {
        throw new Error("Failed to get ticket data");
      }

      setAppState((prev) => ({ ...prev, ticket: ticketData }));

      // Fetch user by email
      const userData = await apiService.fetchUserByEmail(
        ticketData.requester.email
      );
      if (!userData) {
        setAppState((prev) => ({
          ...prev,
          loading: false,
          error: "Customer not found",
        }));
        return;
      }

      setAppState((prev) => ({ ...prev, user: userData }));

      // Fetch posts by user ID
      const postsData = await apiService.fetchPostsByUserId(userData.id);
      setAppState((prev) => ({ ...prev, posts: postsData }));

      // Generate initial reply draft
      const draft = replyGenerator.generateReply(
        ticketData,
        userData,
        postsData,
        tone
      );
      setAppState((prev) => ({ ...prev, replyDraft: draft, loading: false }));
    } catch (error) {
      console.error("Error initializing app:", error);
      setAppState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : "An error occurred",
      }));
    }
  };

  const handleRefresh = () => {
    initializeApp();
  };

  const handleRegenerateReply = async () => {
    console.log("Regenerate button clicked");
    console.log("Current ticket:", ticket);
    console.log("Current user:", user);
    console.log("Current posts:", posts);
    console.log("Current tone:", tone);

    if (ticket && user) {
      setRegenerating(true);
      console.log("Generating new reply...");

      // Add a small delay to show the loading state
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newDraft = replyGenerator.regenerateReply(
        ticket,
        user,
        posts,
        tone
      );
      console.log("New draft generated:", newDraft);
      setAppState((prev) => ({ ...prev, replyDraft: newDraft }));
      setRegenerating(false);
      console.log("State updated with new draft");

      // Show success toast
      setToast({ message: "Reply regenerated successfully!", type: "success" });
    } else {
      console.log("Cannot regenerate: missing ticket or user data");
      setToast({ message: "Cannot regenerate: missing data", type: "error" });
    }
  };

  const handleToneChange = (newTone: "friendly" | "concise") => {
    setAppState((prev) => ({ ...prev, tone: newTone }));
    if (ticket && user) {
      const newDraft = replyGenerator.generateReply(
        ticket,
        user,
        posts,
        newTone
      );
      setAppState((prev) => ({ ...prev, replyDraft: newDraft }));
    }
  };

  const handleCopyToClipboard = async () => {
    if (replyDraft) {
      try {
        await navigator.clipboard.writeText(replyDraft.content);
        setToast({ message: "Reply copied to clipboard!", type: "success" });
      } catch (error) {
        console.error("Failed to copy to clipboard:", error);
        setToast({ message: "Failed to copy to clipboard", type: "error" });
      }
    }
  };

  if (loading) {
    return (
      <div className="zendesk-app p-4 space-y-4">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-24" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="zendesk-app p-4">
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">{error}</p>
            <button
              onClick={handleRefresh}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              Retry
            </button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="zendesk-app p-4 space-y-4 max-w-sm">
      <TicketInfo ticket={ticket} />

      {user && <CustomerInfo user={user} />}

      {posts.length > 0 && <PostsList posts={posts} />}

      {replyDraft && (
        <ReplyDraft
          draft={replyDraft}
          onToneChange={handleToneChange}
          tone={tone}
        />
      )}

      <ActionButtons
        onRefresh={handleRefresh}
        onRegenerate={handleRegenerateReply}
        onCopy={handleCopyToClipboard}
        disabled={!replyDraft}
        loading={loading}
        regenerating={regenerating}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
