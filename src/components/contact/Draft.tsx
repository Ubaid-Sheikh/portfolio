import { useLayoutEffect, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Arrow from "@/components/Arrow";
import Window from "@/components/Window";
import { steps, type Answers, type Status } from "@/components/contact/steps";
import { profile } from "@/data/portfolio";

/** A grey bar where text will appear. */
const Blank = ({ width }: { width: string }) => <span className="inline-block h-3 max-w-full rounded-full bg-line" style={{ width }} />;

const Row = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex min-h-[54px] items-baseline gap-4 border-b border-line py-3.5">
    <span className="w-[62px] shrink-0 text-slate">{name}</span>
    <span className="min-w-0 truncate font-semibold text-ink">{children}</span>
  </div>
);

interface DraftProps {
  answers: Answers;
  step: number;
  status: Status;
}

/**
 * The email I will get. It fills in while the visitor types, with their cursor
 * beside the text, and flies off when it is sent.
 */
const Draft = ({ answers, step, status }: DraftProps) => {
  const still = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const { field } = steps[step];
  const sent = status.type === "sent";

  useLayoutEffect(() => {
    const board = boardRef.current;
    const text = textRef.current;
    const cursor = cursorRef.current;
    if (!board || !text || !cursor) return;

    const place = () => {
      // A long message moves up, so its last line stays in view.
      const room = text.parentElement!.clientHeight;
      const lift = Math.max(0, text.offsetHeight - room);
      text.style.transform = `translateY(${-lift}px)`;

      const end = board.querySelector<HTMLElement>("[data-end]");
      if (!end) return;
      let x = 6;
      let y = 10 - (field === "message" ? lift : 0);
      for (let at: HTMLElement | null = end; at && at !== board; at = at.offsetParent as HTMLElement | null) {
        x += at.offsetLeft;
        y += at.offsetTop;
      }
      x = Math.min(x, board.clientWidth - 78);
      y = Math.min(y, board.clientHeight - 54);
      cursor.style.transform = `translate(${x}px, ${y}px)`;
    };
    place();
    const resize = new ResizeObserver(place);
    resize.observe(board);
    return () => resize.disconnect();
  }, [answers, field]);

  const show = (key: typeof field, blank: ReactNode) => (
    <>
      {answers[key] || (field === key ? null : blank)}
      {field === key && <span data-end="" className="inline-block h-4 w-px align-middle" />}
    </>
  );

  return (
    <div aria-hidden="true" className="relative">
      <p className="display-lg absolute inset-0 grid place-content-center text-center font-display !text-white">Sent. Talk to you soon.</p>
      <motion.div
        // Above the text, which only shows once the draft has left
        className="relative"
        initial={false}
        animate={sent ? { x: 120, y: -760, rotate: 10, scale: 0.72, opacity: 0 } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
        transition={
          still
            ? { duration: 0 }
            : sent
              ? { duration: 0.95, ease: [0.6, -0.18, 0.5, 1], opacity: { duration: 0.2, delay: 0.75 } }
              : { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
        }
      >
        <Window title="The email I'll get" note={<span className="text-slate">{status.type === "sending" ? "Sending" : "Draft"}</span>}>
          <div ref={boardRef} className="relative px-5 pb-5 text-[16px] leading-snug">
            <Row name="To">{profile.email}</Row>
            <Row name="From">{show("name", <Blank width="120px" />)}</Row>
            <Row name="Reply to">{show("email", <Blank width="190px" />)}</Row>
            <Row name="Subject">{show("subject", <Blank width="150px" />)}</Row>
            <div className="mt-5 h-[168px] overflow-hidden">
              <p ref={textRef} className="whitespace-pre-line leading-normal transition-transform duration-300 [overflow-wrap:anywhere]">
                {show(
                  "message",
                  <span className="flex flex-col gap-4 pt-1.5">
                    <Blank width="94%" />
                    <Blank width="100%" />
                    <Blank width="88%" />
                    <Blank width="46%" />
                  </span>,
                )}
              </p>
            </div>
            <div ref={cursorRef} className="absolute left-0 top-0 text-teal-ink transition-transform duration-500 [transition-timing-function:var(--ease-out)]">
              <Arrow />
              <span className="tag absolute left-[19px] top-[19px] max-w-[130px] truncate bg-teal">{answers.name.trim() || "You"}</span>
            </div>
          </div>
        </Window>
      </motion.div>
    </div>
  );
};

export default Draft;
