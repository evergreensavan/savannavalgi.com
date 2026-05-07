"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Check, Send, Loader2 } from "lucide-react";
import Reveal from "./Reveal";
import { SITE } from "@/lib/content";

type FormValues = {
  name: string;
  email: string;
  mobile: string;
  cohort: string;
  gender: string;
  country: string;
  message: string;
  consent: boolean;
};

const COHORTS = [
  "5th – 25th October 2026 (Himachal)",
  "8th – 28th February 2027 (Himachal)",
  "Tell me when next dates open",
];

const COUNTRIES = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "Netherlands",
  "Spain",
  "Italy",
  "Switzerland",
  "Singapore",
  "United Arab Emirates",
  "Other",
];

export default function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      email: "",
      mobile: "",
      cohort: "",
      gender: "",
      country: "India",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    // TODO: wire to your endpoint of choice (Formspree, Resend, custom API).
    // For now we simulate a successful submission.
    await new Promise((r) => setTimeout(r, 1100));
    // eslint-disable-next-line no-console
    console.log("Reservation request:", data);
    setSubmitting(false);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section
      id="register"
      className="py-24 md:py-32 bg-gradient-to-b from-mountain-50 to-ivory"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-dawn-500 font-medium text-center">
            Reserve your seat
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-mountain-700 mt-4 leading-tight text-center max-w-3xl mx-auto">
            Begin your{" "}
            <span className="italic text-dawn-500 font-normal">inner vacation.</span>
          </h2>
          <p className="mt-5 text-mountain-600 text-center max-w-2xl mx-auto leading-relaxed">
            Tell us a little about you. Savan reads every form personally and will
            reply within 48 hours with next steps and a 15-minute call invite.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-12 bg-ivory rounded-3xl shadow-soft border border-mountain-100 p-7 md:p-10"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Your name" error={errors.name?.message}>
                <input
                  {...register("name", { required: "Please share your name" })}
                  type="text"
                  className="form-input"
                  placeholder="Full name"
                />
              </Field>

              <Field label="Email" error={errors.email?.message}>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email",
                    },
                  })}
                  type="email"
                  className="form-input"
                  placeholder="you@email.com"
                />
              </Field>

              <Field label="Mobile / WhatsApp" error={errors.mobile?.message}>
                <input
                  {...register("mobile", {
                    required: "We'll need a number to reach you",
                  })}
                  type="tel"
                  className="form-input"
                  placeholder="+91 98xxx xxxxx"
                />
              </Field>

              <Field label="Country" error={errors.country?.message}>
                <select
                  {...register("country", { required: "Select your country" })}
                  className="form-input"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Preferred cohort" error={errors.cohort?.message}>
                <select
                  {...register("cohort", { required: "Please select a cohort" })}
                  className="form-input"
                >
                  <option value="">Select dates…</option>
                  {COHORTS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Gender (optional)" error={errors.gender?.message}>
                <select {...register("gender")} className="form-input">
                  <option value="">Prefer not to say</option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Non-binary</option>
                  <option>Other</option>
                </select>
              </Field>
            </div>

            <Field
              label="What's drawing you to this immersion? (optional)"
              error={errors.message?.message}
              className="mt-5"
            >
              <textarea
                {...register("message")}
                rows={4}
                className="form-input resize-none"
                placeholder="Anything you'd like Savan to know — what you're working with, what you're hoping for…"
              />
            </Field>

            <label className="mt-6 flex gap-3 items-start text-sm text-mountain-600 cursor-pointer">
              <input
                type="checkbox"
                {...register("consent", {
                  required: "Please agree before submitting",
                })}
                className="mt-1 w-4 h-4 accent-dawn-500"
              />
              <span>
                I&apos;m okay with {SITE.brand} reaching out via email or WhatsApp
                with details about The Inner Vacation.
              </span>
            </label>
            {errors.consent?.message && (
              <p className="text-xs text-dawn-600 mt-1">
                {errors.consent.message}
              </p>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
              <p className="text-xs text-mountain-500">
                14 seats per cohort · payment plan available · response within 48h
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-mountain-700 hover:bg-mountain-600 disabled:opacity-70 text-ivory px-8 py-3.5 text-sm md:text-base tracking-wide transition-colors"
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending…
                  </>
                ) : submitted ? (
                  <>
                    <Check size={18} />
                    Reservation received
                  </>
                ) : (
                  <>
                    Reserve my seat
                    <Send size={16} />
                  </>
                )}
              </button>
            </div>

            {submitted && (
              <p className="mt-4 text-sm text-sage-400 text-center sm:text-right">
                Thank you. Savan will personally reply within 48 hours.
              </p>
            )}
          </form>
        </Reveal>
      </div>

      <style jsx>{`
        .form-input {
          width: 100%;
          background: #fbf6ee;
          border: 1px solid rgba(31, 51, 68, 0.12);
          border-radius: 12px;
          padding: 0.85rem 1rem;
          font-size: 0.95rem;
          color: #1f3344;
          transition: border-color 0.2s, background 0.2s;
        }
        .form-input::placeholder {
          color: rgba(31, 51, 68, 0.4);
        }
        .form-input:focus {
          outline: none;
          border-color: #d36b57;
          background: #fffcf6;
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  children,
  error,
  className,
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="text-xs uppercase tracking-[0.18em] text-mountain-500 block mb-2">
        {label}
      </span>
      {children}
      {error && <span className="text-xs text-dawn-600 mt-1 block">{error}</span>}
    </label>
  );
}
