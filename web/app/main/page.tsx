"use client";

import { useEffect, useState } from "react";
import { databases, DATABASE_ID, SNIPPETS_COLLECTION_ID } from "@/lib/appwrite";
import { useAppwrite } from "@/app/context/AppwriteContext";
import { Snippet } from "@/lib/types";
import CodeEditor from "@/app/components/editor/CodeEditor";
import SnippetCard from "@/app/components/editor/SnippetCard";
import { Query } from "appwrite";

export default function Dashboard() {
  const { user } = useAppwrite();
  const [snippets, setSnippets] = useState<Snippet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserSnippets();
    }
  }, [user]);

  async function fetchUserSnippets() {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        SNIPPETS_COLLECTION_ID,
        [Query.orderDesc("$createdAt"), Query.limit(10)]
      );
      setSnippets(response.documents as Snippet[]);
    } catch (error) {
      console.error("Error fetching snippets:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-50">
          Welcome back, <span className="text-pink-500">{user?.name}</span>! 👋
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Create beautiful code snippets with AI-powered explanations and
          automatic PNG generation.
        </p>
      </div>

      {/* Code Editor Section */}
      <div className="bg-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl border border-slate-700">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-50 mb-2">
            ✨ Create New Snippet
          </h2>
          <p className="text-slate-400 text-sm">
            Paste your code, choose a theme, and let AI do the magic!
          </p>
        </div>
        <CodeEditor />
      </div>

      {/* Recent Snippets Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-50">
            📚 Recent Snippets
          </h2>
          {snippets.length > 0 && (
            <p className="text-slate-400 text-sm">
              {snippets.length} snippet{snippets.length !== 1 ? "s" : ""}
            </p>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-pink-600 border-t-transparent"></div>
            <p className="text-slate-400 mt-4">Loading snippets...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && snippets.length === 0 && (
          <div className="bg-slate-800 rounded-2xl p-12 text-center border border-slate-700">
            <div className="bg-slate-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-300 mb-2">
              No snippets yet
            </h3>
            <p className="text-slate-500">
              Create your first code snippet above to get started!
            </p>
          </div>
        )}

        {/* Snippets Grid */}
        {!loading && snippets.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {snippets.map((snippet) => (
              <SnippetCard key={snippet.$id} snippet={snippet} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
