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
  "w-full rounded-xl border-2 border-transparent bg-cream px-4 py-3.5 text-ink placeholder:text-ink/40 outline-none transition focus:border-sun focus:ring-4 focus:ring-sun/30 aria-[invalid=true]:border-[#e5674b]";
const label = "mb-1.5 block text-sm font-bold";

export function WaitlistForm() {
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
      <p id={`${name}-error`} className="mt-1.5 text-sm font-bold text-[#ffb4a3]">
        {errors[name]?.message as string}
      </p>
    ) : null;

  const a11y = (name: keyof WaitlistInput) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mx-auto grid max-w-2xl gap-5 text-left sm:grid-cols-2">
      <div>
        <label htmlFor="parentName" className={label}>Your name</label>
        <input id="parentName" autoComplete="name" placeholder="Your full name" className={field} {...a11y("parentName")} {...register("parentName")} />
        {err("parentName")}
      </div>
      <div>
        <label htmlFor="email" className={label}>Email</label>
        <input id="email" type="email" autoComplete="email" placeholder="you@email.com" className={field} {...a11y("email")} {...register("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="phone" className={label}>Phone / WhatsApp</label>
        <input id="phone" type="tel" autoComplete="tel" placeholder="With country code" className={field} {...a11y("phone")} {...register("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="childAge" className={label}>Child’s age</label>
        <select id="childAge" className={field} {...a11y("childAge")} {...register("childAge")}>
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
        <label htmlFor="city" className={label}>City</label>
        <input id="city" autoComplete="address-level2" placeholder="Your city" className={field} {...a11y("city")} {...register("city")} />
        {err("city")}
      </div>
      <div>
        <label htmlFor="source" className={label}>
          How did you hear about us? <span className="font-normal text-cream/60">(optional)</span>
        </label>
        <select id="source" defaultValue="" className={field} {...register("source")}>
          <option value="">Choose one</option>
          {waitlist.sources.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Honeypot */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-snug text-cream/85">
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
          <p role="alert" className="text-sm font-bold text-[#ffb4a3]">
            Something went wrong. Please try again in a moment.
          </p>
        )}
        <p className="text-sm text-cream/60">No spam. Just camp dates and one useful activity.</p>
      </div>
    </form>
  );
}
