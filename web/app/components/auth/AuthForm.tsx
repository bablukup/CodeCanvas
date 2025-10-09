"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppwrite } from "@/app/context/AppwriteContext";
import Button from "@/app/components/ui/Button";
import { AuthMode } from "@/lib/types";

interface AuthFormProps {
  mode: AuthMode;
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { login, signup } = useAppwrite();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isSignup = mode === "signup";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      if (isSignup) {
        // Signup flow
        if (!formData.name) {
          setError("Name is required");
          setIsLoading(false);
          return;
        }
        await signup(formData.email, formData.password, formData.name);
      } else {
        // Login flow
        await login(formData.email, formData.password);
      }

      // Redirect to main app after successful auth
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Authentication failed");
    } finally {
      setIsLoading(false);
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-slate-800 rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-50 mb-2">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-slate-400">
            {isSignup
              ? "Sign up to start building with CodeCanvas"
              : "Log in to continue coding"}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 mb-6">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name field (only for signup) */}
          {isSignup && (
            <div>
              <label
                htmlFor="name"
                className="block text-slate-300 text-sm font-medium mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required={isSignup}
                className="w-full bg-slate-700 text-slate-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-600 transition-all"
                placeholder="John Doe"
              />
            </div>
          )}

          {/* Email field */}
          <div>
            <label
              htmlFor="email"
              className="block text-slate-300 text-sm font-medium mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-slate-700 text-slate-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-600 transition-all"
              placeholder="you@example.com"
            />
          </div>

          {/* Password field */}
          <div>
            <label
              htmlFor="password"
              className="block text-slate-300 text-sm font-medium mb-2"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={8}
              className="w-full bg-slate-700 text-slate-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-600 transition-all"
              placeholder="••••••••"
            />
            <p className="text-slate-500 text-xs mt-1">Minimum 8 characters</p>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
          >
            {isSignup ? "Create Account" : "Log In"}
          </Button>
        </form>

        {/* Toggle Link */}
        <div className="mt-6 text-center">
          <p className="text-slate-400 text-sm">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <a
              href={isSignup ? "/login" : "/signup"}
              className="text-pink-500 hover:text-pink-400 font-semibold transition-colors"
            >
              {isSignup ? "Log In" : "Sign Up"}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
