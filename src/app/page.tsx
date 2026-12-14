/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import HackathonsSection from "@/components/section/hackathons-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import AchievementsSection from "@/components/section/achievements-section";
import { Icons } from "@/components/icons";
import { MailIcon, PhoneIcon } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2.5 flex flex-col order-2 md:order-1">
              <BlurFade delay={BLUR_FADE_DELAY * 0.5}>
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground w-fit">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  Open to SWE, Data Science &amp; AI/ML Roles
                </div>
              </BlurFade>
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 1.5}>
                <p className="text-sm font-medium text-foreground/90">
                  {DATA.headline}
                </p>
              </BlurFade>
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-base lg:text-lg"
                delay={BLUR_FADE_DELAY * 2}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2.5}>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Link
                    href={`mailto:${DATA.contact.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-3.5 py-1.5 text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <MailIcon className="size-3.5" />
                    Email Me
                  </Link>
                  <Link
                    href={DATA.contact.social.LinkedIn.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-1.5 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <Icons.linkedin className="size-3.5" />
                    LinkedIn
                  </Link>
                  <Link
                    href={DATA.contact.social.GitHub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-1.5 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <Icons.github className="size-3.5" />
                    GitHub
                  </Link>
                  <Link
                    href={DATA.contact.social.X.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-1.5 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <Icons.x className="size-3.5" />
                    @manjeetvnit
                  </Link>
                  <Link
                    href={`tel:${DATA.contact.tel.replace(/[^+\d]/g, "")}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-1.5 text-xs sm:text-sm font-medium hover:bg-muted transition-colors"
                  >
                    <PhoneIcon className="size-3.5" />
                    {DATA.contact.tel}
                  </Link>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                <AvatarFallback>{DATA.initials}</AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>

          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
              {DATA.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-border bg-card/60 p-3 flex flex-col gap-0.5"
                >
                  <span className="text-[11px] text-muted-foreground font-medium">
                    {item.label}
                  </span>
                  <span className="text-sm sm:text-base font-bold tracking-tight">
                    {item.value}
                  </span>
                  <span className="text-[11px] text-muted-foreground leading-snug">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3.5}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{DATA.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection items={DATA.work} expandAll />
          </BlurFade>
        </div>
      </section>

      <section id="leadership">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 6.5}>
            <h2 className="text-xl font-bold">Positions of Responsibility</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <WorkSection items={DATA.leadership} expandAll />
          </BlurFade>
        </div>
      </section>

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-5">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Technical Skills</h2>
          </BlurFade>
          <div className="flex flex-col gap-4">
            {DATA.skillGroups.map((group, groupIdx) => (
              <BlurFade
                key={group.category}
                delay={BLUR_FADE_DELAY * 9.5 + groupIdx * 0.05}
              >
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {group.category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-3.5 flex items-center gap-2"
                      >
                        {skill.icon && (
                          <skill.icon className="size-4 rounded overflow-hidden object-contain" />
                        )}
                        <span className="text-foreground text-sm font-medium">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </BlurFade>
            ))}
            <BlurFade delay={BLUR_FADE_DELAY * 10.5}>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Core Engineering
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Data Structures & Algorithms",
                    "Object-Oriented Design",
                    "System Architecture",
                    "Distributed PySpark / Hadoop",
                    "REST APIs",
                    "Git",
                  ].map((core) => (
                    <Badge
                      key={core}
                      variant="secondary"
                      className="text-xs font-medium px-2.5 py-1 rounded-lg"
                    >
                      {core}
                    </Badge>
                  ))}
                </div>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>

      <section id="achievements">
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <AchievementsSection />
        </BlurFade>
      </section>

      <section id="hackathons">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <HackathonsSection />
        </BlurFade>
      </section>

      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
