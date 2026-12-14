import Link from "next/link";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import { MailIcon, PhoneIcon } from "lucide-react";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-8 sm:p-10 relative mt-4">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center pt-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Let&apos;s Build Together
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance text-sm sm:text-base">
          Open to Software Engineering, Data Science, and AI/ML roles. Reach out
          directly via email, LinkedIn, X, phone, or GitHub — I respond quickly.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-3.5 py-2 text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <MailIcon className="size-3.5 sm:size-4 shrink-0" />
            {DATA.contact.email}
          </Link>
          <Link
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/90 px-3.5 py-2 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
          >
            <Icons.linkedin className="size-3.5 sm:size-4 shrink-0" />
            LinkedIn
          </Link>
          <Link
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/90 px-3.5 py-2 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
          >
            <Icons.github className="size-3.5 sm:size-4 shrink-0" />
            GitHub
          </Link>
          <Link
            href={DATA.contact.social.X.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/90 px-3.5 py-2 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
          >
            <Icons.x className="size-3.5 sm:size-4 shrink-0" />
            @manjeetvnit
          </Link>
          <Link
            href={`tel:${DATA.contact.tel.replace(/[^+\d]/g, "")}`}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/90 px-3.5 py-2 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
          >
            <PhoneIcon className="size-3.5 sm:size-4 shrink-0" />
            {DATA.contact.tel}
          </Link>
        </div>
      </div>
    </div>
  );
}
