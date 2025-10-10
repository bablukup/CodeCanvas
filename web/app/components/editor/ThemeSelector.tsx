"use client";

import { CodeTheme } from "@/lib/types";

interface ThemeSelectorProps {
  selectedTheme: CodeTheme;
  onThemeChange: (theme: CodeTheme) => void;
}

const themes: { value: CodeTheme; label: string; colors: string }[] = [
  {
    value: "dracula",
    label: "Dracula",
    colors: "bg-gradient-to-r from-purple-600 to-pink-600",
  },
  {
    value: "monokai",
    label: "Monokai",
    colors: "bg-gradient-to-r from-yellow-600 to-orange-600",
  },
  {
    value: "github-dark",
    label: "GitHub Dark",
    colors: "bg-gradient-to-r from-slate-700 to-slate-900",
  },
  {
    value: "nord",
    label: "Nord",
    colors: "bg-gradient-to-r from-blue-500 to-cyan-500",
  },
  {
    value: "one-dark-pro",
    label: "One Dark Pro",
    colors: "bg-gradient-to-r from-indigo-600 to-purple-600",
  },
  {
    value: "synthwave-84",
    label: "Synthwave 84",
    colors: "bg-gradient-to-r from-pink-500 to-purple-700",
  },
];

export default function ThemeSelector({
  selectedTheme,
  onThemeChange,
}: ThemeSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-slate-300 text-sm font-semibold">
        Choose Theme
      </label>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {themes.map((theme) => (
          <button
            key={theme.value}
            onClick={() => onThemeChange(theme.value)}
            className={`
              relative p-4 rounded-xl transition-all duration-200
              ${
                selectedTheme === theme.value
                  ? "ring-2 ring-pink-600 ring-offset-2 ring-offset-slate-900 scale-105"
                  : "hover:scale-105"
              }
            `}
          >
            {/* Color preview */}
            <div className={`h-16 rounded-lg mb-2 ${theme.colors}`}></div>

            {/* Theme name */}
            <p
              className={`text-sm font-medium ${
                selectedTheme === theme.value
                  ? "text-pink-500"
                  : "text-slate-300"
              }`}
            >
              {theme.label}
            </p>

            {/* Selected indicator */}
            {selectedTheme === theme.value && (
              <div className="absolute top-2 right-2 bg-pink-600 rounded-full p-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
