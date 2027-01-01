import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Lock, Mic, MonitorUp, PhoneOff, Search, ShieldAlert } from "lucide-react";
import type { ArtKind } from "@/data/portfolio";
import { candles } from "@/components/art/candles";
import { cn } from "@/lib/utils";

/* Illustrations of each product, drawn in code. They are not screenshots. */

const Line = ({ width, className = "bg-ink/15" }: { width: string; className?: string }) => (
  <span className={cn("block h-2 rounded-full", className)} style={{ width }} />
);

const EmailArt = () => (
  <div className="lifted w-full max-w-[600px] rounded-[18px] border border-ink/10 bg-panel p-3 sm:p-4">
    <div className="mb-3 flex items-center gap-2 rounded-[10px] bg-line/70 px-3 py-2 text-sm text-slate">
      <Search size={15} /> Search mail
    </div>
    <div className="grid grid-cols-[0.9fr_1.25fr] gap-3">
      <div className="space-y-2">
        {["Mail team", "Directory sync", "Migration", "Security"].map((sender, i) => (
          <div key={sender} className={cn("rounded-[10px] p-3", i === 0 ? "bg-navy text-white" : "bg-line/50 text-ink")}>
            <p className="mb-2 text-sm font-semibold leading-none">{sender}</p>
            <Line width={`${[82, 64, 74, 56][i]}%`} className={i === 0 ? "bg-white/50" : undefined} />
          </div>
        ))}
      </div>
      <div className="flex flex-col rounded-[10px] border border-line p-4">
        <p className="text-base font-bold leading-tight text-ink">Mailboxes moved</p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-ink">
          <Lock size={14} className="shrink-0" /> Signed and encrypted
        </p>
        <div className="mt-5 space-y-2.5">
          {["100%", "92%", "97%", "58%"].map((width) => (
            <Line key={width} width={width} />
          ))}
        </div>
        <span className="mt-auto self-start rounded-[9px] bg-teal px-3.5 py-2 text-sm font-semibold text-white">Reply</span>
      </div>
    </div>
  </div>
);

const ChatArt = () => (
  <div className="relative w-full max-w-[520px] pb-10 pr-4 sm:pr-8">
    <div className="lifted grid grid-cols-[0.55fr_1.45fr] overflow-hidden rounded-[18px] bg-panel">
      <div className="space-y-1 border-r border-line p-3 text-sm text-slate">
        {["general", "design", "backend", "release"].map((channel, i) => (
          <p key={channel} className={cn("truncate rounded-[8px] px-2 py-1.5", i === 2 && "bg-navy font-semibold text-white")}>
            # {channel}
          </p>
        ))}
      </div>
      <div className="space-y-3 p-4 pb-36 text-sm">
        <p className="w-fit rounded-[12px] rounded-bl-[3px] bg-line px-3.5 py-2">Queue is clear again</p>
        <p className="ml-auto w-fit rounded-[12px] rounded-br-[3px] bg-teal px-3.5 py-2 font-medium text-white">Nice. Ship it?</p>
      </div>
    </div>
    <div className="lifted absolute bottom-0 right-0 w-[52%] rounded-[18px] bg-navy p-2.5 ring-4 ring-teal">
      <div className="grid grid-cols-2 gap-2">
        {["bg-teal", "bg-slate dark:bg-line"].map((color) => (
          <span key={color} className={cn("flex aspect-[4/3] items-end overflow-hidden rounded-[10px]", color)}>
            <svg viewBox="0 0 60 45" className="h-full w-full text-white/80" fill="currentColor">
              <circle cx="30" cy="19" r="8" />
              <path d="M12 45c1-11 8-16 18-16s17 5 18 16z" />
            </svg>
          </span>
        ))}
      </div>
      <div className="mt-2.5 flex justify-center gap-2 text-white">
        {[Mic, MonitorUp, PhoneOff].map((Icon, i) => (
          <span key={i} className={cn("rounded-full p-2", i === 2 ? "bg-white text-navy" : "bg-white/20")}>
            <Icon size={14} />
          </span>
        ))}
      </div>
    </div>
  </div>
);

const ExchangeArt = () => (
  <div className="lifted w-full max-w-[270px] rounded-[36px] border border-white/25 bg-charcoal dark:bg-paper p-2.5">
    <div className="rounded-[28px] bg-panel p-5">
      <span className="mx-auto mb-5 block h-1.5 w-16 rounded-full bg-ink/20" />
      <p className="text-sm text-slate">Market</p>
      <p className="text-2xl font-bold leading-tight text-ink">BTC / USDT</p>
      <svg viewBox="0 0 240 150" className="mt-5 w-full">
        {candles.map(([open, close, low, high], i) => {
          const x = 10 + i * 20;
          const y = (value: number) => 150 - value * 1.4;
          const up = close > open;
          return (
            <g key={i} className={up ? "fill-teal-ink stroke-teal-ink" : "fill-ink/35 stroke-ink/35"}>
              <line x1={x} x2={x} y1={y(high)} y2={y(low)} strokeWidth="1.5" />
              <rect x={x - 5} y={y(Math.max(open, close))} width="10" height={Math.abs(close - open) * 1.4} rx="1.5" stroke="none" />
            </g>
          );
        })}
      </svg>
      <div className="mt-5 grid grid-cols-2 gap-2 text-center text-sm font-semibold text-white">
        <span className="rounded-[10px] bg-teal py-3">Buy</span>
        <span className="rounded-[10px] bg-navy py-3">Sell</span>
      </div>
    </div>
  </div>
);

const traffic = [34, 48, 40, 56, 44, 92, 50, 38, 60, 46, 86, 42, 54, 36, 48, 78, 44, 52];

const ShieldArt = () => (
  <div className="lifted w-full max-w-[600px] rounded-[18px] border border-ink/10 bg-panel p-4 sm:p-5">
    <p className="font-bold text-ink">Incoming traffic</p>
    <div className="mt-4 flex h-32 items-end gap-1.5 sm:gap-2">
      {traffic.map((value, i) => (
        <span
          key={i}
          className={cn("flex-1 rounded-t-[3px]", value > 70 ? "bg-ink" : "bg-teal-ink/30")}
          style={{ height: `${value}%` }}
        />
      ))}
    </div>
    <div className="mt-4 space-y-2 text-sm">
      {["SQL injection", "Cross-site scripting", "OS command injection"].map((attack) => (
        <p key={attack} className="flex items-center gap-2.5 rounded-[10px] bg-line/60 px-3.5 py-2.5">
          <ShieldAlert size={16} className="shrink-0 text-ink" />
          {attack}
          <span className="ml-auto font-semibold text-teal-ink">Blocked</span>
        </p>
      ))}
    </div>
  </div>
);

const art = { email: EmailArt, chat: ChatArt, exchange: ExchangeArt, shield: ShieldArt };

const grounds: Record<ArtKind, string> = {
  email: "bg-line dots",
  chat: "bg-teal dots-light",
  exchange: "bg-navy dots-light",
  shield: "bg-line dots",
};

/** A product illustration on its own ground. */
const ProjectArt = ({ kind, className }: { kind: ArtKind; className?: string }) => {
  const Art = art[kind];
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The picture drifts a little slower than the card around it.
  const y = useTransform(scrollYProgress, [0, 1], [26, -26]);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("flex select-none items-center justify-center overflow-hidden p-5 leading-normal sm:p-9", grounds[kind], className)}
    >
      <motion.div style={still ? undefined : { y }} className="flex w-full justify-center">
        <Art />
      </motion.div>
    </div>
  );
};

export default ProjectArt;
