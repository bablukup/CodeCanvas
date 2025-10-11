"use client";

import { useEffect, useState } from "react";
import {
  client,
  databases,
  DATABASE_ID,
  SNIPPETS_COLLECTION_ID,
} from "@/lib/appwrite";

interface RealtimeCounterProps {
  snippetId: string;
  initialViews: number;
}

export default function RealtimeCounter({
  snippetId,
  initialViews,
}: RealtimeCounterProps) {
  const [views, setViews] = useState(initialViews);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    // Increment view count when component mounts
    incrementView();

    // Subscribe to realtime updates
    const unsubscribe = client.subscribe(
      `databases.${DATABASE_ID}.collections.${SNIPPETS_COLLECTION_ID}.documents.${snippetId}`,
      (response: any) => {
        if (
          response.events.includes(
            "databases.*.collections.*.documents.*.update"
          )
        ) {
          const payload = response.payload as any;
          if (payload.liveViews !== undefined) {
            setViews(payload.liveViews);
            setIsLive(true);

            // Remove live indicator after 2 seconds
            setTimeout(() => setIsLive(false), 2000);
          }
        }
      }
    );

    return () => {
      unsubscribe();
    };
  }, [snippetId]);

  async function incrementView() {
    try {
      const response = await databases.updateDocument(
        DATABASE_ID,
        SNIPPETS_COLLECTION_ID,
        snippetId,
        {
          liveViews: initialViews + 1,
        }
      );
      setViews(response.liveViews);
    } catch (error) {
      console.error("Error incrementing view:", error);
    }
  }

  return (
    <div className="flex items-center gap-2">
      {/* Live Indicator */}
      {isLive && (
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
      )}

      {/* Eye Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-slate-400"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
        <path
          fillRule="evenodd"
          d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
          clipRule="evenodd"
        />
      </svg>

      {/* View Count */}
      <span className="text-slate-300 font-semibold">
        {views.toLocaleString()}
      </span>

      <span className="text-slate-500 text-sm">
        {views === 1 ? "view" : "views"}
      </span>
    </div>
  );
}
