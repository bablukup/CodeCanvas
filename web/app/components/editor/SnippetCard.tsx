"use client";

import { Snippet } from "@/lib/types";
import Link from "next/link";

interface SnippetCardProps {
  snippet: Snippet;
}

export default function SnippetCard({ snippet }: SnippetCardProps) {
  // Format date
  const createdDate = new Date(snippet.$createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Truncate code for preview
  const codePreview =
    snippet.code.length > 150
      ? snippet.code.substring(0, 150) + "..."
      : snippet.code;

  return (
    <Link href={`/${snippet.$id}`}>
      <div className="bg-slate-800 rounded-xl p-6 hover:bg-slate-750 transition-all duration-200 border border-slate-700 hover:border-pink-600 hover:shadow-lg hover:shadow-pink-600/10 cursor-pointer group">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="bg-pink-600/20 rounded-lg px-3 py-1">
              <span className="text-pink-500 text-xs font-semibold uppercase">
                {snippet.theme}
              </span>
            </div>
            <div className="flex items-center gap-1 text-slate-400 text-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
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
              <span>{snippet.liveViews}</span>
            </div>
          </div>
          <p className="text-slate-500 text-xs">{createdDate}</p>
        </div>

        {/* Code Preview */}
        <div className="bg-slate-900 rounded-lg p-4 mb-4">
          <pre className="text-slate-300 text-sm font-mono overflow-hidden whitespace-pre-wrap break-words">
            {codePreview}
          </pre>
        </div>

        {/* AI Explanation Preview */}
        <div className="flex items-start gap-2 mb-4">
          <div className="bg-green-500/20 rounded p-1 mt-0.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-green-500"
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
          <p className="text-slate-400 text-sm line-clamp-2">
            {snippet.aiExplanation}
          </p>
        </div>

        {/* View Details Link */}
        <div className="flex items-center gap-2 text-pink-500 text-sm font-semibold group-hover:text-pink-400 transition-colors">
          <span>View Details</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 group-hover:translate-x-1 transition-transform"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>
    </Link>
  );
}
