import { Lock, Mic, MonitorUp, PhoneOff, Search, ShieldAlert } from "lucide-react";
import type { ArtKind } from "@/data/portfolio";

/* Illustrations of each product, drawn in code. They are not screenshots. */

const Line = ({ width, className = "bg-porcelain/25" }: { width: string; className?: string }) => (
  <span className={`block h-2 rounded-full ${className}`} style={{ width }} />
);

const EmailArt = () => (
  <div className="w-full max-w-[620px] rounded-2xl bg-midnight/90 p-3 shadow-[0_40px_70px_-20px_rgb(var(--midnight))] sm:p-4">
    <div className="mb-3 flex items-center gap-2 rounded-lg bg-porcelain/10 px-3 py-2 text-sm text-haze">
      <Search size={15} /> Search mail
    </div>
    <div className="grid grid-cols-[0.9fr_1.25fr] gap-3">
      <div className="space-y-2">
        {["Mail team", "Directory sync", "Migration", "Security"].map((sender, i) => (
          <div key={sender} className={`rounded-lg p-3 ${i === 0 ? "bg-sapphire" : "bg-porcelain/[0.06]"}`}>
            <p className="mb-2 text-sm font-semibold leading-none">{sender}</p>
            <Line width={`${[82, 64, 74, 56][i]}%`} className={i === 0 ? "bg-porcelain/60" : undefined} />
          </div>
        ))}
      </div>
      <div className="flex flex-col rounded-lg bg-porcelain p-4 text-navy">
        <p className="text-base font-bold leading-tight">Mailboxes moved</p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-sapphire">
          <Lock size={14} /> Signed and encrypted
        </p>
        <div className="mt-5 space-y-2.5">
          {["100%", "92%", "97%", "58%"].map((width) => (
            <Line key={width} width={width} className="bg-navy/20" />
          ))}
        </div>
        <span className="mt-auto self-start rounded-md bg-navy px-3.5 py-2 text-sm font-semibold text-porcelain">Reply</span>
      </div>
    </div>
  </div>
);

const ChatArt = () => (
  <div className="relative w-full max-w-[620px] pb-12 pr-4 sm:pr-10">
    <div className="grid grid-cols-[0.55fr_1.45fr] overflow-hidden rounded-2xl bg-midnight/90 shadow-[0_40px_70px_-20px_rgb(var(--midnight))]">
      <div className="space-y-1.5 bg-porcelain/[0.06] p-3 text-sm">
        {["general", "design", "backend", "release"].map((channel, i) => (
          <p key={channel} className={`truncate rounded-md px-2 py-1.5 ${i === 2 ? "bg-sapphire font-semibold" : "text-haze"}`}>
            # {channel}
          </p>
        ))}
      </div>
      <div className="space-y-3 p-4 pb-40 text-sm">
        <p className="w-fit rounded-xl rounded-bl-sm bg-porcelain/10 px-3.5 py-2">Queue is clear again</p>
        <p className="ml-auto w-fit rounded-xl rounded-br-sm bg-gold px-3.5 py-2 font-medium text-midnight">Nice. Ship it?</p>
      </div>
    </div>
    <div className="absolute bottom-0 right-0 w-[50%] rounded-2xl bg-navy p-2.5 shadow-[0_40px_70px_-20px_rgb(var(--midnight))] ring-1 ring-porcelain/15">
      <div className="grid grid-cols-2 gap-2">
        {["bg-sapphire", "bg-steel"].map((color) => (
          <span key={color} className={`flex aspect-[4/3] items-end justify-center overflow-hidden rounded-lg ${color}`}>
            <svg viewBox="0 0 60 45" className="h-full w-full text-midnight/45" fill="currentColor">
              <circle cx="30" cy="19" r="8" />
              <path d="M12 45c1-11 8-16 18-16s17 5 18 16z" />
            </svg>
          </span>
        ))}
      </div>
      <div className="mt-2.5 flex justify-center gap-2">
        {[Mic, MonitorUp, PhoneOff].map((Icon, i) => (
          <span key={i} className={`rounded-full p-2 ${i === 2 ? "bg-ruby text-midnight" : "bg-porcelain/15"}`}>
            <Icon size={14} />
          </span>
        ))}
      </div>
    </div>
  </div>
);

/** Open, close, low, high for each candle. */
const candles = [
  [30, 42, 24, 48], [42, 36, 30, 47], [36, 50, 33, 55], [50, 46, 40, 56], [46, 62, 43, 66], [62, 55, 50, 67],
  [55, 58, 48, 63], [58, 74, 54, 79], [74, 68, 63, 80], [68, 84, 65, 90], [84, 80, 74, 92], [80, 95, 77, 100],
];

const ExchangeArt = () => (
  <div className="w-full max-w-[270px] rounded-[36px] bg-midnight p-3 shadow-[0_40px_70px_-20px_rgb(var(--midnight))] ring-1 ring-porcelain/20">
    <div className="rounded-[26px] bg-navy p-5">
      <span className="mx-auto mb-5 block h-1.5 w-16 rounded-full bg-porcelain/25" />
      <p className="text-sm text-haze">Market</p>
      <p className="text-2xl font-bold leading-tight">BTC / USDT</p>
      <svg viewBox="0 0 240 150" className="mt-5 w-full">
        {candles.map(([open, close, low, high], i) => {
          const x = 10 + i * 20;
          const y = (value: number) => 150 - value * 1.4;
          const up = close > open;
          return (
            <g key={i} className={up ? "fill-gold stroke-gold" : "fill-haze/60 stroke-haze/60"}>
              <line x1={x} x2={x} y1={y(high)} y2={y(low)} strokeWidth="1.5" />
              <rect x={x - 5} y={y(Math.max(open, close))} width="10" height={Math.abs(close - open) * 1.4} rx="1.5" stroke="none" />
            </g>
          );
        })}
      </svg>
      <div className="mt-5 grid grid-cols-2 gap-2 text-center text-sm font-semibold text-midnight">
        <span className="rounded-lg bg-gold py-3">Buy</span>
        <span className="rounded-lg border border-gold/60 py-3 text-gilt">Sell</span>
      </div>
      <div className="mt-4 space-y-2.5">
        <Line width="100%" />
        <Line width="72%" />
      </div>
    </div>
  </div>
);

const traffic = [34, 48, 40, 56, 44, 92, 50, 38, 60, 46, 86, 42, 54, 36, 48, 78, 44, 52];

const ShieldArt = () => (
  <div className="w-full max-w-[620px] rounded-2xl bg-midnight/90 p-4 shadow-[0_40px_70px_-20px_rgb(var(--midnight))] sm:p-5">
    <p className="text-base font-bold">Incoming traffic</p>
    <div className="mt-4 flex h-36 items-end gap-1.5 sm:gap-2">
      {traffic.map((value, i) => (
        <span
          key={i}
          className={`flex-1 rounded-t-[3px] ${value > 70 ? "bg-ruby" : "bg-gold/55"}`}
          style={{ height: `${value}%` }}
        />
      ))}
    </div>
    <div className="mt-4 space-y-2 text-sm">
      {["SQL injection", "Cross-site scripting", "OS command injection"].map((attack) => (
        <p key={attack} className="flex items-center gap-2.5 rounded-lg bg-porcelain/[0.07] px-3.5 py-2.5">
          <ShieldAlert size={16} className="shrink-0 text-ruby" />
          {attack}
          <span className="ml-auto text-haze">Blocked</span>
        </p>
      ))}
    </div>
  </div>
);

const art = { email: EmailArt, chat: ChatArt, exchange: ExchangeArt, shield: ShieldArt };

const ProjectArt = ({ kind }: { kind: ArtKind }) => {
  const Art = art[kind];
  return <Art />;
};

export default ProjectArt;
