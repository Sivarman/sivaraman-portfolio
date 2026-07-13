"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { SITE_CONFIG } from "@/constants";
import { contactFormSchema, type ContactFormSchema } from "@/lib/validations/contact";
import { cn } from "@/lib/utils";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

type FieldConfig = {
  name: keyof ContactFormSchema;
  label: string;
  type: "text" | "email";
  placeholder: string;
};

const TEXT_FIELDS: FieldConfig[] = [
  { name: "name", label: "Name", type: "text", placeholder: "Your full name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
  { name: "subject", label: "Subject", type: "text", placeholder: "What's this about?" },
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormSchema) => {
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error(
        "EmailJS is not configured. Set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY."
      );
      setStatus("error");
      return;
    }

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
          to_email: SITE_CONFIG.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatus("success");
      reset();
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="glass-card flex flex-col items-center gap-4 p-10 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-semibold text-white">
            Message sent successfully
          </h3>
          <p className="mt-1 text-sm text-slate-400">
            Thanks for reaching out — I&apos;ll get back to you soon. You can also
            reach me directly at{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-blue-400 hover:underline">
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-secondary !px-5 !py-2 text-sm"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="glass-card flex flex-col gap-5 p-6 sm:p-8"
    >
      {TEXT_FIELDS.map((field) => {
        const error = errors[field.name];
        return (
          <div key={field.name} className="flex flex-col gap-2">
            <label htmlFor={field.name} className="text-sm font-medium text-slate-300">
              {field.label}
            </label>
            <input
              id={field.name}
              type={field.type}
              placeholder={field.placeholder}
              aria-invalid={error ? "true" : "false"}
              aria-describedby={error ? `${field.name}-error` : undefined}
              className={cn(
                "rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-blue-400/50 focus:bg-white/[0.05]",
                error ? "border-red-500/50" : "border-white/10"
              )}
              {...register(field.name)}
            />
            {error ? (
              <p id={`${field.name}-error`} role="alert" className="text-xs text-red-400">
                {error.message}
              </p>
            ) : null}
          </div>
        );
      })}

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-slate-300">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me about your project, role, or just say hi..."
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(
            "resize-none rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition-colors focus:border-blue-400/50 focus:bg-white/[0.05]",
            errors.message ? "border-red-500/50" : "border-white/10"
          )}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" role="alert" className="text-xs text-red-400">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            Something went wrong sending your message. Please try again, or
            email me directly at{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="underline hover:text-red-200">
              {SITE_CONFIG.email}
            </a>
            .
          </span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary mt-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
