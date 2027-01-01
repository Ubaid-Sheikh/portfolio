import { useEffect, useRef, useState } from "react";
import { movementSteps, profile } from "@/data/portfolio";
import Title from "@/components/Title";
import Engraving from "@/components/Engraving";
import type { SceneHandle } from "@/components/watchScene";

interface MovementProps {
  /** True once the page may do the heavy work of building the watch. */
  build: boolean;
  /** False while the intro covers the page, so the watch waits to assemble. */
  ready: boolean;
}

const Movement = ({ build, ready }: MovementProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<SceneHandle | null>(null);
  const readyRef = useRef(ready);
  const syncRef = useRef(() => {});
  const [scene, setScene] = useState<"loading" | "shown" | "unavailable">("loading");

  useEffect(() => {
    readyRef.current = ready;
    syncRef.current();
  }, [ready]);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    if (!build) {
      // Download the code early, build the scene later.
      import("@/components/watchScene").catch(() => {});
      return;
    }

    let cancelled = false;
    let onScreen = true;

    const update = () => sceneRef.current?.setProgress(-section.getBoundingClientRect().top / canvas.clientHeight);
    const sync = () => sceneRef.current?.setRunning(readyRef.current && onScreen && !document.hidden);
    const lean = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      sceneRef.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    syncRef.current = sync;

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(section);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("pointermove", lean, { passive: true });
    document.addEventListener("visibilitychange", sync);

    import("@/components/watchScene")
      .then(({ createWatchScene }) => {
        if (cancelled) return;
        sceneRef.current = createWatchScene({
          canvas,
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        update();
        sync();
        setScene("shown");
      })
      .catch(() => setScene("unavailable"));

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("pointermove", lean);
      document.removeEventListener("visibilitychange", sync);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [build]);

  return (
    <div ref={sectionRef}>
      <div className="movement-stage ground-hero" aria-hidden="true">
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${scene === "shown" ? "opacity-100" : "opacity-0"}`}
        />
        {/* Without WebGL, an engraved dial takes the place of the watch. */}
        {scene === "unavailable" && (
          <Engraving
            pattern="rosette"
            className="absolute left-1/2 top-[8%] aspect-square w-[min(80vw,46svh)] -translate-x-1/2 lg:left-[70%] lg:top-1/2 lg:w-[min(44vw,78svh)] lg:-translate-y-1/2"
          />
        )}
        <div className="movement-scrim" />
      </div>

      <div className="movement-copy">
        <section className="movement-step">
          <div className="shell">
            {ready ? (
              <Title lines={["Real-time", "systems,", "finely made"]} />
            ) : (
              <h1 className="display-xl invisible">Real-time systems, finely made</h1>
            )}
            <p className="lead mt-6 !max-w-[42ch] lg:mt-9">
              I'm {profile.name}, a full stack developer at {profile.company}. I build email, chat and exchange products.
              As with a good watch, most of the work is where you don't see it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-10">
              <a href="#work" className="btn btn-gold">
                See my work
              </a>
              <a href="#inside" className="btn btn-quiet">
                Look inside
              </a>
            </div>
          </div>
        </section>

        {movementSteps.map((step, i) => (
          <section key={step.lines[0]} id={i === 0 ? "inside" : undefined} className="movement-step scroll-mt-0">
            <div className="shell">
              <h2 className="display-lg">
                {step.lines.map((line) => (
                  <span key={line} className="block">
                    {line}{" "}
                  </span>
                ))}
              </h2>
              <p className="lead mt-6 !max-w-[38ch] text-haze">{step.body}</p>
            </div>
          </section>
        ))}

        <section className="movement-step">
          <div className="shell">
            <h2 className="display-lg">
              <span className="block">Closed up, </span>
              <span className="block">it just runs</span>
            </h2>
            <p className="lead mt-6 !max-w-[38ch] text-haze">
              That is how the chat platform I work on is built, part by part. The best result is that nobody has to think
              about it.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Movement;
