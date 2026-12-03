"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

interface LoginFormValues {
  email: string;
  password: string;
}

export default function LoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (values) => {
    setMessage("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        setMessage(
          result?.error?.description ??
            result?.message ??
            "Login failed. Please check your email and password."
        );
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setMessage("Unable to reach the server. Please try again.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1.5">
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Welcome back
        </h3>
        <p className="text-sm text-zinc-500">
          Enter your email and password to login
        </p>
      </div>

      {message && (
        <div
          className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-800"
          role="alert"
        >
          {message}
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-zinc-950">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="m@example.com"
            autoComplete="email"
            className="flex h-9 w-full rounded-md border border-zinc-200 px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-zinc-950">
            Password
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className="flex h-9 w-full rounded-md border border-zinc-200 px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && (
            <p className="text-xs text-red-600">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 disabled:pointer-events-none disabled:opacity-50"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-zinc-500">
        {"Don't have an account? "}
        <Link className="font-medium text-zinc-950 underline" href="/register">
          Register
        </Link>
      </p>
    </div>
  );
}
