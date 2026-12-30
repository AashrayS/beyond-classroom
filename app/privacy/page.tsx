import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Contact } from "@/components/ui/Contact";

export const metadata: Metadata = {
  title: "Privacy note | BizJuniors by Polygnan",
  description: "What we collect when you join the BizJuniors waitlist, why, and how to change or delete it.",
};

const sections = [
  {
    h: "What we collect",
    p: [
      "When you join the waitlist we collect your name, email, phone or WhatsApp number, your city, your child’s age if you share it and, if you choose to tell us, how you heard about us.",
      "We do not ask for a child’s name or photo through this form.",
    ],
  },
  {
    h: "Why we collect it",
    p: [
      "Only to contact you about BizJuniors: when places open and what you need to know before joining. City and age help us plan.",
    ],
  },
  {
    h: "What we don’t do",
    p: ["We don’t sell your details, and we don’t share them with advertisers."],
  },
  {
    h: "How we keep it",
    p: [
      "Your details are stored securely, and only the Polygnan team can see them. We keep them while we run the waitlist, or until you ask us to remove them.",
    ],
  },
  {
    h: "Your choices",
    p: [
      "You can ask to see, correct or delete your details, or stop hearing from us, at any time. Just reply to any email or WhatsApp message we send you.",
      "Ticking the consent box is how you agree to this. You can take that consent back whenever you like.",
    ],
  },
  {
    h: "Photos on this site",
    p: ["The photos are from Polygnan’s own events and are shared with parents’ permission."],
  },
];

export default function PrivacyPage() {
  return (
    <main className="container-bc max-w-3xl py-12 sm:py-20">
      <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-ink/70 transition-colors hover:text-green">
        <ArrowLeft aria-hidden className="size-4" /> Back to BizJuniors
      </Link>

      <article className="mt-10">
        <p className="font-bold text-green">BizJuniors by Polygnan</p>
        <h1 className="display-lg mt-4">Privacy note</h1>
        <p className="lead mt-6">
          A short, plain-language note on what happens to the details you share when you join our waitlist.
        </p>

        <div className="mt-12 grid gap-12">
          {sections.map((s) => (
            <section key={s.h} className="grid gap-3 sm:grid-cols-[12rem_1fr] sm:gap-10">
              <h2 className="font-display text-xl font-semibold">{s.h}</h2>
              <div className="grid gap-3">
                {s.p.map((t) => (
                  <p key={t} className="leading-relaxed text-ink/75">
                    {t}
                  </p>
                ))}
                {s.h === "Your choices" && (
                  <Contact before="You can also write to us: " className="leading-relaxed text-ink/75" linkClass="font-semibold text-ink underline underline-offset-4 hover:text-green" />
                )}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-8 text-sm text-ink/50">Last updated December 2026.</p>
      </article>
    </main>
  );
}
