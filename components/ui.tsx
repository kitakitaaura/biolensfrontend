import { cn } from "@/lib/utils";

export function Badge({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "cyan" | "violet" | "green" | "red" }) {
  const tones = {
    blue: "border-blue/30 bg-blue/10 text-blue",
    cyan: "border-cyan/30 bg-cyan/10 text-cyan",
    violet: "border-violet/30 bg-violet/10 text-violet",
    green: "border-success/30 bg-success/10 text-success",
    red: "border-danger/30 bg-danger/10 text-danger"
  };
  return <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", tones[tone])}>{children}</span>;
}

export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={cn("glass rounded-[8px] p-5 shadow-lift", className)}>{children}</section>;
}

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-5">
      <p className="mb-1 text-xs uppercase tracking-[0.22em] text-cyan">{eyebrow}</p>
      <h2 className="text-xl font-semibold text-text">{title}</h2>
    </div>
  );
}
