"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

interface RegisterFormValues {
  username: string;
  phoneNumber: string;
  address: {
    addressLine1: string;
    addressLine2: string;
    road: string;
    linkAddress: string;
  };
  email: string;
  password: string;
  confirmPassword: string;
  profile: string;
}

export default function RegisterForm() {
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      username: "",
      phoneNumber: "",
      address: {
        addressLine1: "",
        addressLine2: "",
        road: "",
        linkAddress: "",
      },
      email: "",
      password: "",
      confirmPassword: "",
      profile:
        "https://i.pinimg.com/736x/93/4b/3c/934b3caee1473322784f8cc36d5ce59b.jpg",
    },
  });

  const onSubmit: SubmitHandler<RegisterFormValues> = async (values) => {
    setMessage("");
    setIsSuccess(false);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        setMessage(
          result?.error?.description ??
            result?.message ??
            "Registration failed. Please try again."
        );
        return;
      }

      setMessage(result?.message ?? "Registered successfully. You can login now.");
      setIsSuccess(true);
      reset();
    } catch {
      setMessage("Unable to reach the server. Please try again.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6 space-y-1.5">
        <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Create an account
        </h3>
        <p className="text-sm text-zinc-500">
          Enter your details below to register your account
        </p>
      </div>

      {message && (
        <div
          className={`mb-4 rounded-md px-3 py-2 text-sm ${
            isSuccess
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
          role={isSuccess ? "status" : "alert"}
        >
          {message}
          {isSuccess && (
            <span className="block pt-1">
              <Link className="font-medium underline" href="/login">
                Go to login
              </Link>
            </span>
          )}
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <label htmlFor="username" className="text-sm font-medium text-zinc-950">
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="johndoe"
            className="flex h-9 w-full rounded-md border border-zinc-200 px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("username", { required: "Username is required" })}
          />
          {errors.username && (
            <p className="text-xs text-red-600">{errors.username.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="phoneNumber" className="text-sm font-medium text-zinc-950">
            Phone Number
          </label>
          <input
            id="phoneNumber"
            type="tel"
            placeholder="+1 (555) 000-0000"
            className="flex h-9 w-full rounded-md border border-zinc-200 px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("phoneNumber", { required: "Phone number is required" })}
          />
          {errors.phoneNumber && (
            <p className="text-xs text-red-600">{errors.phoneNumber.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-zinc-950">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="m@example.com"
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
            className="flex h-9 w-full rounded-md border border-zinc-200 px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && (
            <p className="text-xs text-red-600">{errors.password.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="confirmPassword"
            className="text-sm font-medium text-zinc-950"
          >
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className="flex h-9 w-full rounded-md border border-zinc-200 px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950"
            {...register("confirmPassword", {
              required: "Please confirm your password",
            })}
          />
          {errors.confirmPassword && (
            <p className="text-xs text-red-600">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 disabled:pointer-events-none disabled:opacity-50"
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
