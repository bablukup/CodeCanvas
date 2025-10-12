"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppwrite } from "@/app/context/AppwriteContext";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAppwrite();
  const router = useRouter();

  // Redirect to home if already logged in
  useEffect(() => {
    if (!loading && user) {
      router.push("/");
    }
  }, [user, loading, router]);

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-pink-600 border-t-transparent"></div>
          <p className="text-slate-400 mt-4">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render auth pages if user is logged in
  if (user) {
    return null;
  }

  return <>{children}</>;
}
