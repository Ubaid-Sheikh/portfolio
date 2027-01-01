import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import { journeySteps, profile } from "@/data/portfolio";
import Heading from "@/components/Heading";
import type { SceneHandle } from "@/components/systemScene";

const sceneLabels = ["HAProxy", "Node.js", "RabbitMQ", "PostgreSQL", "Redis"];

const sendStatus = [
  "Sending",
  "Leaving the app",
  "HAProxy is picking a server",
  "Waiting its turn in RabbitMQ",
  "Saved in PostgreSQL",
  "Delivered to everyone",
];

const Journey = () => {
  const journeyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SceneHandle | null>(null);
  const [hasScene, setHasScene] = useState(false);
  const [sendStop, setSendStop] = useState<number | null>(null);

  useEffect(() => {
    const journey = journeyRef.current;
    const canvas = canvasRef.current;
    const labels = labelsRef.current;
    if (!journey || !canvas || !labels) return;

    let cancelled = false;
    let onScreen = true;

    const update = () => {
      const travelled = -journey.getBoundingClientRect().top;
      sceneRef.current?.setProgress(travelled / canvas.clientHeight);
    };
    const updateRunning = () => sceneRef.current?.setRunning(onScreen && !document.hidden);

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      updateRunning();
    });
    observer.observe(journey);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("visibilitychange", updateRunning);

    import("@/components/systemScene")
      .then(({ createSystemScene }) => {
        if (cancelled) return;
        sceneRef.current = createSystemScene({
          canvas,
          labels: Array.from(labels.children) as HTMLElement[],
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        });
        update();
        updateRunning();
        setHasScene(true);
      })
      // Without WebGL the page still reads well on the plain background.
      .catch(() => setHasScene(false));

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("scroll", update);
      document.removeEventListener("visibilitychange", updateRunning);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  const isSending = sendStop !== null && sendStop < 5;

  const sendMessage = () => {
    setSendStop(0);
    sceneRef.current?.send(setSendStop);
  };

  return (
    <div ref={journeyRef}>
      <div className="journey-stage sweep-hero" aria-hidden="true">
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${hasScene ? "opacity-100" : "opacity-0"}`}
        />
        <div className="journey-scrim" />
        <div ref={labelsRef}>
          {sceneLabels.map((label) => (
            <span key={label} className="scene-label">
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="journey-copy">
        <section className="journey-step journey-step-hero">
          <div className="shell">
            <Heading as="h1" wide="I build real-time" narrow="systems, end to end." className="heading-hero" />
            <p className="lead mt-6 text-frost">
              I'm {profile.name}, a full stack developer at {profile.company} in {profile.location}. I work on email,
              chat and exchange products, from the React interface to the database cluster behind it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {hasScene && (
                <button type="button" className="btn btn-signal" onClick={sendMessage} disabled={isSending}>
                  <Send size={18} aria-hidden="true" />
                  Send a test message
                </button>
              )}
              <a href="#work" className="btn btn-quiet">
                See my work
              </a>
            </div>
            <p className="mt-4 min-h-[1.65em] text-signal" role="status">
              {sendStop !== null && sendStatus[sendStop]}
            </p>
          </div>
        </section>

        {journeySteps.map((step) => (
          <section key={step.wide} className="journey-step">
            <div className="shell">
              <Heading wide={step.wide} narrow={step.narrow} />
              <p className="lead mt-5 max-w-[38ch] text-frost">{step.body}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Journey;
