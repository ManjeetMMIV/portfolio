import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";
import { DATA } from "@/data/resume";

export default function AchievementsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <div className="flex items-center w-full">
        <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
          <span className="text-background text-sm font-medium">
            Achievements &amp; Certifications
          </span>
        </div>
        <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {DATA.achievements.map((item) => (
          <div
            key={item.title}
            className="border border-border rounded-xl p-4 bg-card/60 flex flex-col gap-2 hover:border-foreground/20 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Award className="size-4 text-primary shrink-0" />
                <h3 className="font-semibold text-sm leading-snug">
                  {item.title}
                </h3>
              </div>
              <Badge
                variant="secondary"
                className="text-[10px] font-medium shrink-0"
              >
                {item.badge}
              </Badge>
            </div>
            <p className="text-xs font-medium text-foreground/80">
              {item.subtitle}
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
