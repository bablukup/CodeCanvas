"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  databases,
  DATABASE_ID,
  SNIPPETS_COLLECTION_ID,
  storage,
  STORAGE_BUCKET_ID,
} from "@/lib/appwrite";
import { Snippet } from "@/lib/types";
import RealtimeCounter from "@/app/components/ui/RealtimeCounter";
import Button from "@/app/components/ui/Button";

export default function SnippetDetailPage() {
  const params = useParams();
  const snippetId = params.snippetId as string;

  const [snippet, setSnippet] = useState<Snippet | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (snippetId) {
      fetchSnippet();
    }
  }, [snippetId]);

  async function fetchSnippet() {
    try {
      const doc = await databases.getDocument(
        DATABASE_ID,
        SNIPPETS_COLLECTION_ID,
        snippetId as string
      );
      setSnippet(doc as Snippet);

      // Get image preview URL
      if (doc.imageFileId) {
        const url = storage.getFilePreview(
          STORAGE_BUCKET_ID,
          doc.imageFileId
        ).href;
        setImageUrl(url);
      }
    } catch (err: any) {
      setError(err.message || "Failed to load snippet");
      console.error("Error fetching snippet:", err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-pink-600 border-t-transparent"></div>
          <p className="text-slate-400 mt-4">Loading snippet...</p>
        </div>
      </div>
    );
  }

  if (error || !snippet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-slate-800 rounded-2xl p-8 text-center max-w-md border border-slate-700">
          <div className="bg-red-500/20 rounded-lg p-3 mb-4 inline-block">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-red-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-50 mb-2">Error</h2>
          <p className="text-slate-400 mb-6">{error || "Snippet not found"}</p>
          <Button
            variant="primary"
            onClick={() => (window.location.href = "/")}
          >
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-50 mb-2">
              Code Snippet
            </h1>
            <p className="text-slate-400">
              {new Date(snippet.$createdAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-pink-600/20 rounded-lg px-4 py-2">
              <span className="text-pink-500 font-semibold uppercase text-sm">
                {snippet.theme}
              </span>
            </div>
            <RealtimeCounter
              snippetId={snippetId}
              initialViews={snippet.liveViews}
            />
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Code Display */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-slate-50">📝 Code</h2>
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 overflow-auto max-h-96">
            <pre className="text-slate-300 text-sm font-mono whitespace-pre-wrap break-words">
              {snippet.code}
            </pre>
          </div>
        </div>

        {/* Generated Image */}
        {imageUrl && (
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-50">🎨 Preview</h2>
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex items-center justify-center min-h-96">
              <img
                src={imageUrl}
                alt="Code snippet preview"
                className="rounded-lg max-w-full max-h-96 object-contain"
              />
            </div>
          </div>
        )}
      </div>

      {/* AI Explanation */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 space-y-3">
        <div className="flex items-center gap-2">
          <div className="bg-green-500/20 rounded-lg p-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-green-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-50">✨ AI Explanation</h2>
        </div>
        <p className="text-slate-300 leading-relaxed">
          {snippet.aiExplanation}
        </p>
      </div>

      {/* Back Button */}
      <Button variant="secondary" onClick={() => (window.location.href = "/")}>
        ← Back to Dashboard
      </Button>
    </div>
  );
}
