"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import confetti from "canvas-confetti";
import { ArrowRight, Loader2, PartyPopper } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { camp, waitlist } from "@/lib/content";
import { waitlistSchema, type WaitlistInput } from "@/lib/schema";
import { AGE_EVENT } from "./AgePicker";
import { buttonClass } from "./Button";

const field =
  "w-full rounded-xl border-2 border-ink/20 bg-white px-4 py-3.5 text-ink placeholder:text-ink/40 outline-none transition focus:border-ink focus:ring-4 focus:ring-sun/50 aria-[invalid=true]:border-[#b42318]";
const label = "mb-1.5 block text-sm font-bold";

export function WaitlistForm({ idPrefix = "" }: { idPrefix?: string }) {
  const p = idPrefix;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<WaitlistInput>({ resolver: zodResolver(waitlistSchema), defaultValues: { childAge: "" } });

  // Age picked in the hero pre-fills the form
  useEffect(() => {
    const onAge = (e: Event) => setValue("childAge", (e as CustomEvent<string>).detail, { shouldValidate: true });
    window.addEventListener(AGE_EVENT, onAge);
    return () => window.removeEventListener(AGE_EVENT, onAge);
  }, [setValue]);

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
      <div role="status" className="mx-auto max-w-xl rounded-3xl bg-cream px-8 py-10 text-center text-ink">
        <PartyPopper aria-hidden className="mx-auto size-12 text-green" />
        <p className="mt-4 font-display text-3xl font-bold">You’re on the list!</p>
        <p className="mt-3 text-lg text-ink/75">We’ll message you first when camp dates are out. Keep an eye on your inbox and WhatsApp.</p>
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mx-auto grid max-w-2xl gap-5 text-left sm:grid-cols-2">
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
      <div>
        <label htmlFor={`${p}phone`} className={label}>Phone / WhatsApp</label>
        <input id={`${p}phone`} type="tel" autoComplete="tel" placeholder="With country code" className={field} {...a11y("phone")} {...register("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor={`${p}childAge`} className={label}>Child’s age</label>
        <select id={`${p}childAge`} className={field} {...a11y("childAge")} {...register("childAge")}>
          <option value="" disabled>
            Pick an age
          </option>
          {waitlist.ages.map((a) => (
            <option key={a} value={String(a)}>
              {a} years
            </option>
          ))}
        </select>
        {err("childAge")}
      </div>
      <div>
        <label htmlFor={`${p}city`} className={label}>City</label>
        <input id={`${p}city`} autoComplete="address-level2" placeholder="Your city" className={field} {...a11y("city")} {...register("city")} />
        {err("city")}
      </div>
      <div>
        <label htmlFor={`${p}source`} className={label}>
          How did you hear about us? <span className="font-normal text-ink/60">(optional)</span>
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
        <label htmlFor={`${p}company`}>Company</label>
        <input id={`${p}company`} tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-snug text-ink/85">
          <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-[#ffc93c]" {...a11y("consent")} {...register("consent")} />
          It’s OK to contact me about Beyond Classroom camp dates by email or WhatsApp.
        </label>
        {err("consent")}
      </div>

      <div className="flex flex-col items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className={`${buttonClass("sun", "lg")} w-full sm:w-auto disabled:opacity-70`}>
          {status === "sending" ? (
            <>
              <Loader2 aria-hidden className="size-5 animate-spin" /> Saving your spot…
            </>
          ) : (
            <>
              Join the waitlist <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
        {status === "error" && (
          <p role="alert" className="text-sm font-bold text-[#b42318]">
            Something went wrong. Please try again in a moment.
          </p>
        )}
        <p className="text-sm text-ink/60">No spam. Just camp dates and one useful activity.</p>
      </div>
    </form>
  );
}
