import { camp } from "@/lib/content";

/** Email and WhatsApp links, joined by "or". Renders nothing until one is set in lib/content.ts. */
export function Contact({ before = "", after = "", className, linkClass }: { before?: string; after?: string; className?: string; linkClass?: string }) {
  const links = [
    camp.email && { label: camp.email, href: `mailto:${camp.email}` },
    camp.whatsappUrl && { label: "WhatsApp", href: camp.whatsappUrl },
  ].filter((l) => !!l);
  if (!links.length) return null;
  return (
    <p className={className}>
      {before}
      {links.map((l, i) => (
        <span key={l.href}>
          {i > 0 && " or "}
          <a href={l.href} className={linkClass}>
            {l.label}
          </a>
        </span>
      ))}
      {after}
    </p>
  );
}
