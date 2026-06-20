"use client";

import { motion } from "framer-motion";
import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
};

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
};

const HireMeSection = () => {
  const [form, setForm] = useState<FormState>(initialState);
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const successRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (!successMessage) {
      return;
    }

    successRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    const timeoutId = window.setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [successMessage]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const sendHireMail = async () => {
      setIsSubmitting(true);
      setFormError("");
      setSuccessMessage("");

      try {
        const response = await fetch("/api/hire", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        });

        const data = (await response.json()) as {
          message?: string;
          error?: string;
        };

        if (!response.ok) {
          throw new Error(data.error || "Something went wrong.");
        }

        setSuccessMessage(
          data.message || "Thanks for reaching out. I'll review your message soon.",
        );
        setForm(initialState);
      } catch (error) {
        setFormError(
          error instanceof Error
            ? error.message
            : "Failed to send your message.",
        );
      } finally {
        setIsSubmitting(false);
      }
    };

    void sendHireMail();
  };

  return (
    <section
      id="hire-me"
      className="relative isolate overflow-hidden px-6 py-32 scroll-mt-32"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mono-surface-strong relative overflow-hidden rounded-3xl p-8 md:p-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--accent-soft),transparent_40%),radial-gradient(circle_at_bottom_right,var(--accent-2-soft),transparent_35%)]" />

          <div className="relative z-10">
            <p className="mono-kicker mb-4 tracking-[5px]">
              Hire Me
            </p>

            <h2 className="text-4xl font-extrabold md:text-5xl">
              Let&apos;s build something
              <span className="gradient-text"> great together</span>
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
              Share a few details about your project or opportunity, and I&apos;ll get back to you soon.
            </p>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="mono-surface-strong rounded-3xl p-8 md:p-10"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--muted)]">
                First Name<span className="text-red-500">*</span>
              </span>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                placeholder="Your first name"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-[var(--muted)]">
                Last Name<span className="text-red-500">*</span>
              </span>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                required
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                placeholder="Your last name"
              />
            </label>
          </div>

          <label className="mt-5 block space-y-2">
            <span className="text-sm font-medium text-[var(--muted)]">
              Email<span className="text-red-500">*</span>
            </span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
              placeholder="you@example.com"
            />
          </label>

          <label className="mt-5 block space-y-2">
            <span className="text-sm font-medium text-[var(--muted)]">
              Message<span className="text-red-500">*</span>
            </span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-[var(--text)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
              placeholder="Tell me a little about the opportunity"
            />
          </label>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isSubmitting}
              className="mono-button-primary rounded-full px-8 py-4 font-semibold transition duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
          </div>

          {formError ? (
            <p className="mt-6 rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
              {formError}
            </p>
          ) : null}

          {successMessage ? (
            <motion.p
              ref={successRef}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35 }}
              aria-live="polite"
              className="mt-6 rounded-2xl border border-emerald-500/40 bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(5,150,105,0.8)]"
            >
              {successMessage}
            </motion.p>
          ) : null}
        </motion.form>
      </div>
    </section>
  );
};

export default HireMeSection;
