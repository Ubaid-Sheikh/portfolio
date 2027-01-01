import { useCallback, useEffect, useRef, useState } from "react";
import { Database, MonitorSmartphone, Send, Server, Shuffle, Layers, Users, Zap, type LucideIcon } from "lucide-react";
import { systemParts, type SystemPart } from "@/data/portfolio";
import Rise from "@/components/motion/Rise";
import Unfold from "@/components/motion/Unfold";
import { glideTo } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const icons: Record<SystemPart, LucideIcon> = {
  app: MonitorSmartphone,
  proxy: Shuffle,
  node: Server,
  db: Database,
  cache: Zap,
  queue: Layers,
  team: Users,
};

type Point = [number, number];

const layouts = {
  wide: {
    size: [1200, 410] as Point,
    at: {
      app: [105, 205], proxy: [350, 205], node: [600, 205],
      db: [850, 62], cache: [850, 205], queue: [850, 348], team: [1095, 205],
    } as Record<SystemPart, Point>,
  },
  tall: {
    size: [360, 620] as Point,
    at: {
      app: [180, 45], proxy: [180, 165], node: [180, 290],
      db: [62, 430], cache: [180, 430], queue: [298, 430], team: [180, 570],
    } as Record<SystemPart, Point>,
  },
};

const routes: [SystemPart, SystemPart][] = [
  ["app", "proxy"], ["proxy", "node"], ["node", "db"], ["node", "cache"], ["node", "queue"], ["cache", "team"], ["queue", "team"],
];

/** The order a message travels in. Routes in one step run together. */
const journey: { routes: number[]; arrive: SystemPart }[] = [
  { routes: [0], arrive: "proxy" },
  { routes: [1], arrive: "node" },
  { routes: [2], arrive: "db" },
  { routes: [3], arrive: "cache" },
  { routes: [4], arrive: "queue" },
  { routes: [5, 6], arrive: "team" },
];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** An interactive drawing of the chat platform. */
const System = () => {
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 768px)").matches);
  const [active, setActive] = useState<SystemPart>("app");
  const [sending, setSending] = useState(false);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const pulseRefs = useRef<(SVGCircleElement | null)[]>([]);
  const run = useRef(0);
  const boardRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const { size, at } = layouts[wide ? "wide" : "tall"];
  const [width, height] = size;

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(query.matches);
    const trips = run;
    query.addEventListener("change", update);
    return () => {
      query.removeEventListener("change", update);
      trips.current++;
    };
  }, []);

  const travel = useCallback(
    (ids: number[], id: number) =>
      new Promise<void>((resolve) => {
        const begun = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - begun) / 620));
          const eased = t * t * (3 - 2 * t);
          ids.forEach((route, i) => {
            const path = pathRefs.current[route];
            const pulse = pulseRefs.current[i];
            if (!path || !pulse) return;
            const point = path.getPointAtLength(path.getTotalLength() * eased);
            pulse.setAttribute("cx", String(point.x));
            pulse.setAttribute("cy", String(point.y));
            pulse.style.opacity = t < 1 ? "1" : "0";
          });
          if (t < 1 && id === run.current) requestAnimationFrame(step);
          else resolve();
        };
        requestAnimationFrame(step);
      }),
    [],
  );

  const send = async () => {
    const id = ++run.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setSending(true);
    setActive("app");
    if (wide) glideTo(boardRef.current!, "visible");
    else glideTo(panelRef.current!, "start");
    await wait(still ? 1200 : 500);
    for (const { routes: ids, arrive } of journey) {
      if (id !== run.current) return;
      if (!still) await travel(ids, id);
      if (id !== run.current) return;
      setActive(arrive);
      await wait(1500);
    }
    setSending(false);
  };

  const choose = (part: SystemPart) => {
    run.current++;
    pulseRefs.current.forEach((pulse) => pulse && (pulse.style.opacity = "0"));
    setSending(false);
    setActive(part);
  };

  const line = ([fromX, fromY]: Point, [toX, toY]: Point) => {
    if (wide) {
      const middle = (fromX + toX) / 2;
      return `M ${fromX} ${fromY} C ${middle} ${fromY}, ${middle} ${toY}, ${toX} ${toY}`;
    }
    const middle = (fromY + toY) / 2;
    return `M ${fromX} ${fromY} C ${fromX} ${middle}, ${toX} ${middle}, ${toX} ${toY}`;
  };

  const part = systemParts.find(({ id }) => id === active)!;

  return (
    <Unfold openAt="start 45%" className="on-dark bg-navy text-white">
      <div className="shell py-[clamp(72px,7.5vw,124px)]">
        <div className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <Rise className="max-w-[13ch] !text-white">What happens when you press send</Rise>
            <p className="lead mt-6">
              This is the kind of system behind the chat platform I work on. Send a message and follow it, or choose a part
              to see its job.
            </p>
            <button type="button" className="btn btn-white mt-6" onClick={send} disabled={sending}>
              <Send size={18} aria-hidden="true" /> {sending ? "On its way" : "Send a message"}
            </button>
          </div>
          <div ref={panelRef} role="status" className="min-h-[196px] rounded-[20px] border border-white/25 p-6 sm:p-7">
            <p className="display-sm font-display">{part.name}</p>
            <p className="mt-2 text-lg leading-snug">{part.text}</p>
          </div>
        </div>

        <div
          ref={boardRef}
          className="relative mx-auto mt-12 w-full max-w-[420px] md:max-w-none"
          style={{ aspectRatio: `${width} / ${height}` }}
        >
          <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
            {routes.map(([from, to], i) => (
              <path
                key={`${from}-${to}`}
                ref={(element) => (pathRefs.current[i] = element)}
                d={line(at[from], at[to])}
                fill="none"
                className="stroke-white/35"
                strokeWidth={wide ? 2 : 1.5}
              />
            ))}
            {[0, 1].map((i) => (
              <circle
                key={i}
                ref={(element) => (pulseRefs.current[i] = element)}
                r={wide ? 9 : 6}
                className="fill-white stroke-teal opacity-0"
                strokeWidth={wide ? 5 : 3.5}
              />
            ))}
          </svg>
          {systemParts.map(({ id, name }) => {
            const Icon = icons[id];
            const on = active === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => choose(id)}
                data-cursor="What's this?"
                style={{ left: `${(at[id][0] / width) * 100}%`, top: `${(at[id][1] / height) * 100}%` }}
                className={cn(
                  "absolute flex min-h-[52px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-[16px] border px-2.5 py-2.5 text-[13px] font-semibold leading-tight transition-[background-color,border-color,color,transform] duration-300 max-md:min-w-[92px] md:min-w-[132px] md:gap-2 md:px-5 md:py-4 md:text-[17px]",
                  on ? "scale-105 border-white bg-white text-navy" : "border-white/30 bg-navy hover:border-white",
                )}
              >
                <Icon aria-hidden="true" strokeWidth={1.75} className={cn("h-5 w-5 md:h-7 md:w-7", on && "text-teal")} />
                {name}
              </button>
            );
          })}
        </div>
      </div>
    </Unfold>
  );
};

export default System;
