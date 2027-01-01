import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Send } from "lucide-react";
import Arrow from "@/components/Arrow";
import Code from "@/components/Code";
import DotGrid from "@/components/DotGrid";
import OpenToWork from "@/components/OpenToWork";
import Frame from "@/components/Frame";
import Window from "@/components/Window";
import { glideTo } from "@/lib/scroll";
import { candles } from "@/components/art/candles";
import { profile } from "@/data/portfolio";

const reply = "Shipping it now.";

const snippet = `io.on("connection", (socket) => {
  socket.on("message", async (msg) => {
    await save(msg);
    io.to(msg.channel).emit("new", msg);
  });
});`;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const ease = [0.45, 0, 0.15, 1] as const;

/**
 * A shared whiteboard. My cursor arrives once, answers a message, moves a card
 * and picks my name. Visitors with a mouse can drag every window.
 */
const Hero = ({ ready }: { ready: boolean }) => {
  const still = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);
  const sendRef = useRef<HTMLSpanElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const shown = useMotionValue(0);
  const press = useMotionValue(1);

  const [canDrag] = useState(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  // The price card starts in the way, and my cursor tidies it up.
  const messy = canDrag && !still;
  const priceX = useMotionValue(messy ? -44 : 0);
  const priceY = useMotionValue(messy ? 34 : 0);
  // On wide screens the windows leave a little faster than the text.
  const [drift] = useState(() => (!still && window.matchMedia("(min-width: 1024px)").matches ? -130 : 0));
  const { scrollYProgress } = useScroll({ target: boardRef, offset: ["start start", "end start"] });
  const windowsY = useTransform(scrollYProgress, [0, 1], [0, drift]);

  const [typed, setTyped] = useState("");
  const [sent, setSent] = useState(false);
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (still) {
      setSent(true);
      setSelected(true);
      return;
    }
    let stopped = false;

    /** A point inside an element, measured on the board. */
    const pointOf = (element: HTMLElement | null, fx: number, fy: number) => {
      // The page may have changed while an animation was running.
      if (!boardRef.current || !element) return [x.get(), y.get()];
      const board = boardRef.current.getBoundingClientRect();
      const box = element.getBoundingClientRect();
      return [box.left - board.left + box.width * fx, box.top - board.top + box.height * fy];
    };
    const moveTo = async ([toX, toY]: number[], duration: number) => {
      await Promise.all([animate(x, toX, { duration, ease }), animate(y, toY, { duration, ease })]);
    };
    const click = async () => {
      await animate(press, 0.8, { duration: 0.09 });
      await animate(press, 1, { duration: 0.14 });
    };

    const play = async () => {
      const board = boardRef.current;
      if (!board) return;
      x.set(board.clientWidth * 0.62);
      y.set(board.clientHeight + 30);
      await wait(350);
      if (stopped) return;
      animate(shown, 1, { duration: 0.2 });

      await moveTo(pointOf(inputRef.current, 0.3, 0.55), 1);
      if (stopped) return;
      await click();
      for (let i = 1; i <= reply.length; i++) {
        if (stopped) return;
        setTyped(reply.slice(0, i));
        await wait(46);
      }
      await moveTo(pointOf(sendRef.current, 0.5, 0.5), 0.45);
      if (stopped) return;
      await click();
      setTyped("");
      setSent(true);
      await wait(350);

      if (messy && !touched.current && !stopped) {
        await moveTo(pointOf(priceRef.current, 0.55, 0.1), 0.75);
        if (stopped) return;
        await click();
        if (!touched.current) {
          const [dx, dy] = [-priceX.get(), -priceY.get()];
          await Promise.all([
            moveTo([x.get() + dx, y.get() + dy], 0.7),
            animate(priceX, 0, { duration: 0.7, ease }),
            animate(priceY, 0, { duration: 0.7, ease }),
          ]);
        }
      }
      if (stopped) return;
      await moveTo(pointOf(nameRef.current, 0.01, 0.06), 0.95);
      if (stopped) return;
      await click();
      setSelected(true);
      await wait(110);
      // Follow the frame as it opens, then rest beside the name.
      await moveTo(pointOf(nameRef.current, 1, 1), 0.6);
      await wait(250);
      if (stopped) return;
      const [restX, restY] = pointOf(nameRef.current, 1, 0.5);
      await moveTo([restX + 10, restY], 0.5);
    };
    play();

    return () => {
      stopped = true;
    };
  }, [ready, still, messy, x, y, shown, press, priceX, priceY]);

  const drag = {
    drag: canDrag,
    dragConstraints: boardRef,
    dragElastic: 0.08,
    dragMomentum: false,
    whileDrag: { scale: 1.03, zIndex: 20 },
    onPointerDown: () => {
      touched.current = true;
    },
    "data-cursor": "Drag me",
  };

  return (
    <section ref={boardRef} data-cursor="You" className="relative overflow-hidden pb-28 lg:min-h-[max(100svh,720px)] lg:pb-0">
      <DotGrid />
      <OpenToWork />
      <div className="shell pointer-events-none relative z-10 flex flex-col justify-center pt-[clamp(80px,10vh,110px)] lg:min-h-[max(100svh,720px)] lg:pb-24 lg:pt-10">
        <h1 className="display-xl lg:!text-[min(8.2vw,9.25rem)]">
          <span ref={nameRef} className="-ml-[0.09em] inline-block">
            <Frame selected={selected}>{profile.name}</Frame>
          </span>
        </h1>
        <p className="mt-5 font-display text-[clamp(1.35rem,2.3vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-teal lg:mt-7 lg:text-[min(2.1vw,2.25rem)]">
          {profile.role} at {profile.company}
        </p>
        <p className="lead mt-4 !max-w-[41ch]">
          I build email, chat and trading products that people use together, from the React screen down to the servers.
        </p>
        <div className="pointer-events-auto mt-8 flex flex-wrap gap-3">
          <a
            href="#work"
            className="btn btn-navy"
            onClick={(e) => {
              const work = document.getElementById("work");
              if (!work) return;
              e.preventDefault();
              glideTo(work, "start");
            }}
          >
            See my work <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            Open my resume
          </a>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ y: windowsY }}
        className="relative mx-auto mt-14 h-[470px] w-[min(100%,520px)] select-none leading-normal lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-full lg:w-[48%] xl:w-[50%]"
      >
        <motion.div {...drag} className="absolute right-[5%] top-[196px] w-[min(88%,470px)] lg:right-[9%] lg:top-[55%]">
          <Window title="socket.ts" dark note={<span className="text-white/65">Node.js</span>}>
            <Code code={snippet} className="p-4 text-[clamp(9.3px,2.7vw,13px)]" />
          </Window>
        </motion.div>

        <motion.div {...drag} className="absolute left-[5%] top-0 w-[min(80%,350px)] lg:left-[2%] lg:top-[19%] lg:w-[300px] xl:left-[9%] 2xl:left-[14%] 2xl:w-[350px]">
          <Window title="# release" note={<span className="text-slate">3 online</span>}>
            <div className="space-y-2.5 p-4 text-[15px]">
              <p className="w-fit rounded-[12px] rounded-bl-[3px] bg-line px-3.5 py-2">All tests are green.</p>
              <p
                className={`ml-auto w-fit rounded-[12px] rounded-br-[3px] bg-teal px-3.5 py-2 text-white transition-[opacity,transform] duration-300 ${sent ? "" : "translate-y-3 opacity-0"}`}
              >
                {reply}
              </p>
              <div ref={inputRef} className="!mt-4 flex h-11 items-center justify-between rounded-[11px] border border-navy/25 pl-3.5 pr-1.5">
                <span className={typed ? undefined : "text-slate"}>
                  {typed || "Write a message"}
                  {typed && <span className="caret" />}
                </span>
                <span ref={sendRef} className="grid h-8 w-8 place-items-center rounded-[8px] bg-navy text-white">
                  <Send size={15} />
                </span>
              </div>
            </div>
          </Window>
        </motion.div>

        <motion.div
          {...drag}
          ref={priceRef}
          style={{ x: priceX, y: priceY }}
          className="absolute right-[2%] top-[340px] w-[160px] lg:right-[5%] lg:top-[9%] lg:w-[160px] xl:w-[190px] 2xl:w-[216px]"
        >
          <Window title="BTC / USDT">
            <svg viewBox="0 0 240 118" className="block w-full px-3 py-3">
              {candles.map(([open, close, low, high], i) => {
                const cx = 10 + i * 20;
                const at = (value: number) => 116 - value * 1.1;
                const up = close > open;
                return (
                  <g key={i} className={up ? "fill-teal stroke-teal" : "fill-navy/35 stroke-navy/35"}>
                    <line x1={cx} x2={cx} y1={at(high)} y2={at(low)} strokeWidth="1.5" />
                    <rect x={cx - 5} y={at(Math.max(open, close))} width="10" height={Math.abs(close - open) * 1.1} rx="1.5" stroke="none" />
                  </g>
                );
              })}
            </svg>
          </Window>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ x, y, opacity: shown }}
        className="pointer-events-none absolute left-0 top-0 z-30 text-teal"
      >
        <motion.span style={{ scale: press }} className="block origin-top-left">
          <Arrow />
          <span className="tag absolute left-[19px] top-[19px] bg-teal max-[379px]:hidden">{profile.name}</span>
        </motion.span>
      </motion.div>
    </section>
  );
};

export default Hero;
