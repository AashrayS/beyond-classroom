"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import confetti from "canvas-confetti";
import { ArrowRight, FileText, Loader2, PartyPopper } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useForm } from "react-hook-form";
import { camp, waitlist } from "@/lib/content";
import { waitlistSchema, type WaitlistInput } from "@/lib/schema";
import { buttonClass } from "./Button";

const field =
  "w-full rounded-xl border-2 border-ink/20 bg-white px-4 py-3 text-ink placeholder:text-ink/40 outline-none transition focus:border-ink focus:ring-4 focus:ring-sun/50 aria-[invalid=true]:border-[#b42318]";
const label = "mb-1.5 block text-sm font-bold";

export function WaitlistForm({ idPrefix = "" }: { idPrefix?: string }) {
  const p = idPrefix;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const {
    register,
    handleSubmit,
    trigger,
    setFocus,
    formState: { errors },
  } = useForm<WaitlistInput>({ resolver: zodResolver(waitlistSchema), defaultValues: { childAge: "" } });

  // Two short steps: who you are, then how to reach you. Nothing is sent until the end.
  const [step, setStep] = useState<1 | 2>(1);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) setFocus(step === 1 ? "parentName" : "phone");
  }, [step, setFocus]);
  const goTo = (s: 1 | 2) => {
    moved.current = true;
    setStep(s);
  };
  const onFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    if (step === 2) return handleSubmit(onSubmit)(e);
    e.preventDefault();
    if (await trigger(["parentName", "email"], { shouldFocus: true })) goTo(2);
  };

  const onSubmit = async (data: WaitlistInput) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        confetti({ particleCount: 140, spread: 80, origin: { y: 0.7 }, colors: ["#ffc93c", "#8fbc94", "#2e8661", "#f4efe1"] });
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div role="status" className="px-2 py-8 text-center text-ink">
        <PartyPopper aria-hidden className="mx-auto size-12 text-green" />
        <p className="mt-4 font-display text-3xl font-bold">You’re on the list!</p>
        <p className="mt-3 text-lg text-ink/75">You’ll hear from us when the next wave opens. Until then, see what our first young founders did.</p>
        <a href={waitlist.report.href} target="_blank" rel="noopener" className={`${buttonClass("sun")} mt-6`}>
          <FileText aria-hidden className="size-5" />
          {waitlist.report.label}
        </a>
        {camp.whatsappUrl && (
          <a href={camp.whatsappUrl} target="_blank" rel="noopener noreferrer" className={`${buttonClass("ink")} mt-6`}>
            Say hi on WhatsApp
          </a>
        )}
      </div>
    );
  }

  const err = (name: keyof WaitlistInput) =>
    errors[name] ? (
      <p id={`${p}${name}-error`} className="mt-1.5 text-sm font-bold text-[#b42318]">
        {errors[name]?.message as string}
      </p>
    ) : null;

  const a11y = (name: keyof WaitlistInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${p}${name}-error` : undefined,
  });

  return (
    <form onSubmit={onFormSubmit} noValidate className="grid gap-y-4 text-left">
      <p aria-live="polite" className="text-sm font-semibold text-ink/65">
        Step {step} of 2
      </p>
      <div hidden={step !== 1} className={step === 1 ? "grid gap-y-4" : undefined}>
      <div>
        <label htmlFor={`${p}parentName`} className={label}>Your name</label>
        <input id={`${p}parentName`} autoComplete="name" placeholder="Your full name" className={field} {...a11y("parentName")} {...register("parentName")} />
        {err("parentName")}
      </div>
      <div>
        <label htmlFor={`${p}email`} className={label}>Email</label>
        <input id={`${p}email`} type="email" autoComplete="email" placeholder="you@email.com" className={field} {...a11y("email")} {...register("email")} />
        {err("email")}
      </div>
      </div>
      <div hidden={step !== 2} className={step === 2 ? "grid gap-x-5 gap-y-4 sm:grid-cols-2" : undefined}>
      <div>
        <label htmlFor={`${p}phone`} className={label}>Phone / WhatsApp</label>
        <input id={`${p}phone`} type="tel" autoComplete="tel" placeholder="With country code" className={field} {...a11y("phone")} {...register("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor={`${p}city`} className={label}>City</label>
        <input id={`${p}city`} autoComplete="address-level2" placeholder="Where you live" className={field} {...a11y("city")} {...register("city")} />
        {err("city")}
      </div>
      <div>
        <label htmlFor={`${p}childAge`} className={label}>
          Child’s age <span className="font-normal text-ink/60">(optional)</span>
        </label>
        <input id={`${p}childAge`} type="text" inputMode="numeric" maxLength={2} autoComplete="off" placeholder="Age in years" className={field} {...a11y("childAge")} {...register("childAge")} />
        {err("childAge")}
      </div>
      <div>
        <label htmlFor={`${p}source`} className={label}>
          How did you hear? <span className="font-normal text-ink/60">(optional)</span>
        </label>
        <select id={`${p}source`} defaultValue="" className={field} {...register("source")}>
          <option value="">Choose one</option>
          {waitlist.sources.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${p}trap`}>Leave this empty</label>
        <input id={`${p}trap`} tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-bwignore {...register("trap")} />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-snug text-ink/85">
          <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[#ffc93c]" {...a11y("consent")} {...register("consent")} />
          It’s OK to contact me about Founderlings by email or WhatsApp.
        </label>
        {err("consent")}
      </div>
      </div>

      <div className="mt-2 flex flex-col gap-3">
        <button type="submit" disabled={status === "sending"} className={`${buttonClass("sun", "lg")} w-full disabled:opacity-70`}>
          {status === "sending" ? (
            <>
              <Loader2 aria-hidden className="size-5 animate-spin" /> Saving your spot…
            </>
          ) : (
            <>
              {step === 1 ? "Continue" : "Join the waitlist"} <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm font-bold text-[#b42318]">
            Something went wrong. Please try again in a moment.
          </p>
        )}
        <p className="text-center text-sm text-ink/60">
          {step === 2 && (
            <>
              <button type="button" onClick={() => goTo(1)} className="font-semibold text-ink/80 underline decoration-ink/30 underline-offset-2 hover:text-green">
                Back
              </button>
              {" · "}
            </>
          )}
          We’ll only contact you about this programme.{" "}
          <a href="/privacy" target="_blank" rel="noopener" className="font-semibold text-ink/80 underline decoration-ink/30 underline-offset-2 hover:text-green">
            Privacy note
          </a>
        </p>
      </div>
    </form>
  );
}
