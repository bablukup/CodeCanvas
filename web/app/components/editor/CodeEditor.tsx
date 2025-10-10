"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { databases, DATABASE_ID, SNIPPETS_COLLECTION_ID } from "@/lib/appwrite";
import { callAIProcessor } from "@/lib/functions";
import { CodeTheme } from "@/lib/types";
import { ID } from "appwrite";
import ThemeSelector from "./ThemeSelector";
import Button from "../ui/Button";

export default function CodeEditor() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [theme, setTheme] = useState<CodeTheme>("dracula");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  async function handleSaveSnippet() {
    if (!code.trim()) {
      setError("Please enter some code");
      return;
    }

    setError("");
    setIsProcessing(true);

    try {
      // Step 1: Call AI processor function
      const aiResult = await callAIProcessor(code);

      // Step 2: Save snippet to database
      const snippet = await databases.createDocument(
        DATABASE_ID,
        SNIPPETS_COLLECTION_ID,
        ID.unique(),
        {
          code,
          theme,
          aiExplanation: aiResult.explanation,
          imageFileId: aiResult.imageFileId,
          liveViews: 0,
        }
      );

      // Step 3: Redirect to snippet page
      router.push(`/${snippet.$id}`);
    } catch (err: any) {
      console.error("Save error:", err);
      setError(err.message || "Failed to save snippet");
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Error Display */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Code Input */}
      <div className="space-y-3">
        <label className="block text-slate-300 text-sm font-semibold">
          Your Code
        </label>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="// Paste your code here...
function hello() {
  console.log('Hello, CodeCanvas!');
}"
          className="w-full h-64 bg-slate-800 text-slate-50 rounded-xl p-4 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-pink-600 transition-all resize-none"
          disabled={isProcessing}
        />
        <p className="text-slate-500 text-xs">{code.length} characters</p>
      </div>

      {/* Theme Selector */}
      <ThemeSelector selectedTheme={theme} onThemeChange={setTheme} />

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          variant="primary"
          onClick={handleSaveSnippet}
          isLoading={isProcessing}
          fullWidth
        >
          {isProcessing
            ? "Processing with AI..."
            : "✨ Generate & Save Snippet"}
        </Button>
      </div>

      {/* Info Box */}
      <div className="bg-slate-800 rounded-xl p-4 border border-slate-700">
        <div className="flex items-start gap-3">
          <div className="bg-green-500/20 rounded-lg p-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-green-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h3 className="text-slate-200 font-semibold mb-1">AI Magic ✨</h3>
            <p className="text-slate-400 text-sm">
              Our AI will analyze your code, generate a beautiful explanation,
              and create a PNG image automatically!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
