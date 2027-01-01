import { useEffect, useRef } from "react";
import { profile, stackSteps } from "@/data/portfolio";
import Title from "@/components/Title";
import { stackLayers } from "@/components/StackLayers";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Rests near each stop, then moves quickly to the next one. */
const settle = (progress: number) => {
  const base = Math.floor(progress);
  const t = clamp((progress - base - 0.22) / 0.6, 0, 1);
  return base + t * t * (3 - 2 * t);
};

/**
 * The layers of a full stack app as windows, one behind the other. Scrolling
 * lifts the front one away, so the next layer down comes forward.
 */
const Stack = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const group = groupRef.current;
    if (!section || !stage || !group) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const layers = Array.from(group.children) as HTMLElement[];
    const pointer = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    let goal = 0;
    let current = -1;
    let last = 0;
    let frame = 0;

    const place = () => {
      const stop = still ? Math.round(current) : settle(current);
      // 0 is the whole stack, 1 to 5 put one layer in front.
      const opened = clamp(stop, 0, 1);
      const front = Math.max(0, stop - 1);
      group.style.transform = `translate(${mix(-34, 0, opened)}px, ${mix(104, 14, opened)}px) scale(${mix(0.88, 1, opened)}) rotateX(${mix(7, 4, opened) - lean.y * 4}deg) rotateY(${mix(-21, -12, opened) + lean.x * 6}deg)`;
      layers.forEach((layer, i) => {
        const depth = i - front;
        const behind = Math.max(0, depth);
        const gone = clamp(-depth, 0, 1);
        const x = behind * mix(42, 44, opened);
        const y = behind * mix(-69, -58, opened) - gone * 640;
        const z = behind * mix(-58, -120, opened) + gone * 120;
        layer.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateX(${gone * 30}deg)`;
        layer.style.opacity = String(1 - clamp((gone - 0.35) / 0.45, 0, 1));
        layer.style.visibility = gone > 0.98 ? "hidden" : "visible";
        layer.style.setProperty("--shade", String(Math.min(0.66, behind * mix(0.08, 0.22, opened))));
      });
    };

    const tick = (now: number) => {
      const step = last ? Math.min((now - last) / 1000, 0.1) : 0.016;
      last = now;
      const ease = 1 - Math.exp(-9 * step);
      current = still ? goal : mix(current, goal, ease);
      lean.x = mix(lean.x, pointer.x, ease * 0.5);
      lean.y = mix(lean.y, pointer.y, ease * 0.5);
      place();
      const moving =
        Math.abs(goal - current) > 0.001 || Math.abs(pointer.x - lean.x) > 0.005 || Math.abs(pointer.y - lean.y) > 0.005;
      // Nothing runs while nothing moves.
      if (moving) frame = requestAnimationFrame(tick);
      else {
        frame = 0;
        last = 0;
      }
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const top = -section.getBoundingClientRect().top;
      if (top > section.offsetHeight) return;
      goal = clamp(top / stage.clientHeight, 0, stackSteps.length);
      wake();
    };
    const onPointer = (e: PointerEvent) => {
      if (still || e.pointerType !== "mouse" || window.scrollY > section.offsetHeight) return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      wake();
    };

    onScroll();
    current = goal;
    place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div ref={sectionRef}>
      <div ref={stageRef} className="stack-stage ground-hero" aria-hidden="true">
        <div className="stack-view">
          <div ref={groupRef} className="relative h-full w-full [transform-style:preserve-3d]">
            {stackLayers.map((Layer, i) => (
              <div key={i} className="stack-layer absolute inset-0 will-change-transform" style={{ zIndex: stackLayers.length - i }}>
                <Layer />
              </div>
            ))}
          </div>
        </div>
        <div className="stack-scrim" />
      </div>

      <div className="stack-copy">
        <section className="stack-step">
          <div className="shell">
            <Title lines={["Full stack,", "from button", "to database"]} />
            <p className="lead mt-6 !max-w-[40ch] lg:mt-9">
              I'm {profile.name}, a full stack developer at {profile.company}. I build email, chat and exchange products,
              and run the servers behind them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-10">
              <a href="#work" className="btn btn-gold">
                See my work
              </a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
                Open my resume
              </a>
            </div>
          </div>
        </section>

        {stackSteps.map((step) => (
          <section key={step.title} className="stack-step">
            <div className="shell">
              <h2 className="display-lg max-w-[9ch]">{step.title}</h2>
              <p className="lead mt-6 !max-w-[36ch] text-haze">{step.body}</p>
              <p className="mt-5 text-gold">{step.tools}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Stack;
