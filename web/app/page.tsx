"use client";

import { useRouter } from "next/navigation";
import { useAppwrite } from "@/app/context/AppwriteContext";
import { useEffect } from "react";

export default function RootPage() {
  const { user, loading } = useAppwrite();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.push("/(main)");
      } else {
        router.push("/login");
      }
    }
  }, [user, loading, router]);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-pink-600 border-t-transparent"></div>
        <p className="text-slate-400 mt-4">Loading...</p>
      </div>
    </div>
  );
}
