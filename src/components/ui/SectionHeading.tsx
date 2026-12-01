import { cn } from "@/lib/utils/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 flex items-center gap-3",
          isCenter && "justify-center"
        )}
      >
        <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          {eyebrow}
        </span>
      </div>
      <h2
        className={cn(
          "font-serif text-3xl font-medium leading-[1.15] sm:text-4xl lg:text-[2.75rem]",
          isDark ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            isDark ? "text-white/70" : "text-navy/70"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
