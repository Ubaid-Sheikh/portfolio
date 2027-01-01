import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Check, Loader2, Send } from "lucide-react";
import LocalTime from "@/components/LocalTime";
import Window from "@/components/Window";
import { steps, subjects, type Answers, type Field, type Status } from "@/components/contact/steps";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const arrive = {
  initial: { opacity: 0, y: 18, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

const mine = "w-fit max-w-[88%] origin-bottom-left rounded-[16px] rounded-bl-[4px] bg-line px-4 py-2.5";
const yours = "ml-auto block w-fit max-w-[88%] origin-bottom-right whitespace-pre-line rounded-[16px] rounded-br-[4px] bg-teal px-4 py-2.5 text-left text-white [overflow-wrap:anywhere]";

/** A question from me. It shows typing dots for a moment first. */
const Question = ({ children, instant, onShow }: { children: ReactNode; instant: boolean; onShow: () => void }) => {
  const [typing, setTyping] = useState(!instant);

  useEffect(() => {
    if (!typing) {
      onShow();
      return;
    }
    const timer = setTimeout(() => setTyping(false), 700);
    return () => clearTimeout(timer);
  }, [typing, onShow]);

  return (
    <motion.div {...arrive} initial={instant ? false : arrive.initial} className={cn(mine, "[overflow-wrap:anywhere]")}>
      {typing ? (
        <span className="typing" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      ) : (
        children
      )}
    </motion.div>
  );
};

interface ChatFormProps {
  answers: Answers;
  step: number;
  status: Status;
  onChange: (field: Field, value: string) => void;
  onStep: (step: number) => void;
  onSend: () => void;
  onReset: () => void;
}

/** The contact form, asked one question at a time in a chat window. */
const ChatForm = ({ answers, step, status, onChange, onStep, onSend, onReset }: ChatFormProps) => {
  const still = Boolean(useReducedMotion());
  const formRef = useRef<HTMLFormElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const controlRef = useRef<HTMLElement | null>(null);
  const begun = useRef(false);
  // The last question asked so far. An earlier step means an answer is being changed.
  const [reached, setReached] = useState(0);

  const { field, label } = steps[step];
  const value = answers[field];
  const changing = step < reached;
  const sending = status.type === "sending";
  const sent = status.type === "sent";

  const scrollDown = useCallback(() => {
    const log = logRef.current;
    log?.scrollTo({ top: log.scrollHeight, behavior: still ? "auto" : "smooth" });
  }, [still]);

  useEffect(() => {
    if (!changing) scrollDown();
  }, [changing, reached, status.type, scrollDown]);

  // Keep the keyboard in the chat, but don't grab it when the page opens.
  useEffect(() => {
    if (begun.current) controlRef.current?.focus({ preventScroll: true });
  }, [step, status.type]);

  const answer = (text: string) => {
    const clean = text.trim();
    onChange(field, clean);
    if (!clean || sending) return;
    begun.current = true;
    if (step === steps.length - 1) {
      onSend();
      return;
    }
    const next = changing ? reached : step + 1;
    setReached(next);
    onStep(next);
  };

  const change = (index: number) => {
    // Finish a half-changed answer before moving to another one.
    if (changing && !formRef.current?.reportValidity()) return;
    begun.current = true;
    onStep(index === step ? reached : index);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    answer(value);
  };

  const plain = `${answers.message}\n\n${answers.name}`;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(answers.subject)}&body=${encodeURIComponent(plain)}`;
  const whatsapp = `${profile.whatsapp}?text=${encodeURIComponent(`${answers.subject}\n\n${plain}`)}`;

  return (
    <Window
      title={profile.name}
      note={
        <span className="text-slate">
          <LocalTime /> in Rawalpindi
        </span>
      }
      className="flex h-[min(640px,calc(100svh-120px))] min-h-[520px] flex-col"
    >
      <div
        ref={logRef}
        role="log"
        aria-label="Conversation"
        data-lenis-prevent
        data-cursor=""
        className="dots min-h-0 flex-1 overflow-y-auto"
      >
        <div className="flex min-h-full flex-col justify-end gap-3 p-4 text-[17px] leading-snug sm:p-6">
          <div className="mb-auto pb-6">
            <p className="display-sm font-display text-ink">This is the start of our chat</p>
            <p className="mt-1.5 max-w-[42ch] text-slate">The questions are automatic. Your answers go to my inbox as one email.</p>
          </div>
          {steps.slice(0, reached + 1).map(({ field: key, label: name, ask }, i) => {
            const answered = i < reached || (i === steps.length - 1 && (sending || sent));
            return (
              <div key={key} className="contents">
                <Question instant={i === 0 || still} onShow={scrollDown}>
                  {ask(answers)}
                </Question>
                {answered && (
                  <motion.button
                    {...arrive}
                    type="button"
                    disabled={sending || sent}
                    onClick={() => change(i)}
                    aria-label={`${name}: ${answers[key]}. Change it`}
                    data-cursor={sending || sent ? undefined : "Change this"}
                    className={cn(yours, "transition-[box-shadow] enabled:hover:ring-2 enabled:hover:ring-ink", step === i && changing && "ring-2 ring-ink ring-offset-2 ring-offset-panel")}
                  >
                    {answers[key] || "…"}
                  </motion.button>
                )}
              </div>
            );
          })}
          {(sending || sent) && (
            <p className="-mt-1 flex items-center justify-end gap-1.5 text-[15px] text-slate">
              {sent ? "Sent" : "Sending"}
              {sent && <Check size={16} className="text-teal-ink" aria-hidden="true" />}
            </p>
          )}
          {sent && (
            <Question instant={still} onShow={scrollDown}>
              Thank you, {answers.name}. Your message is in my inbox. I'll reply to {answers.email}.
            </Question>
          )}
          {status.type === "failed" && (
            <motion.div {...arrive} className={cn(mine, "border border-error/40 !bg-panel")}>
              <p className="text-error">Your message was not sent. {status.reason}</p>
              <p className="mt-1.5">
                Send the same text{" "}
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link">
                  on WhatsApp
                </a>{" "}
                or{" "}
                <a href={mailto} className="link">
                  from your email app
                </a>
                . It's already filled in.
              </p>
            </motion.div>
          )}
        </div>
      </div>

      <form ref={formRef} onSubmit={submit} data-cursor="" className="border-t border-line p-4 sm:p-5">
        {sent ? (
          <button
            ref={(element) => (controlRef.current = element)}
            type="button"
            className="btn btn-line w-full"
            onClick={() => {
              setReached(0);
              onReset();
            }}
          >
            Write another message
          </button>
        ) : (
          <>
            {field === "subject" && (
              <div className="mb-4 flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <button key={subject} type="button" className="chip !min-h-[40px] !px-3.5 !py-1.5" onClick={() => answer(subject)}>
                    {subject}
                  </button>
                ))}
              </div>
            )}
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <label htmlFor="answer" className="font-semibold text-ink">
                {changing ? `Change ${label.toLowerCase()}` : label}
              </label>
              <span className="text-[15px] text-slate">
                {step + 1} of {steps.length}
              </span>
            </div>
            {field === "message" ? (
              <>
                <textarea
                  ref={(element) => (controlRef.current = element)}
                  id="answer"
                  name="message"
                  rows={3}
                  required
                  readOnly={sending}
                  value={value}
                  onChange={(e) => onChange(field, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) formRef.current?.requestSubmit();
                  }}
                  data-lenis-prevent
                  className="field block resize-none"
                />
                <button type="submit" className="btn btn-navy mt-3 w-full" disabled={sending}>
                  {sending ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
                  {sending ? "Sending message" : "Send message"}
                </button>
              </>
            ) : (
              <div className="relative">
                <input
                  // A new field each time, so a browser warning never stays from the last one.
                  key={field}
                  ref={(element) => (controlRef.current = element)}
                  id="answer"
                  type={field === "email" ? "email" : "text"}
                  name={field}
                  autoComplete={field === "subject" ? "off" : field}
                  enterKeyHint="next"
                  required
                  value={value}
                  onChange={(e) => onChange(field, e.target.value)}
                  className="field !pr-16"
                />
                <button
                  type="submit"
                  aria-label={changing ? "Save" : "Next"}
                  data-cursor={changing ? "Save" : "Next"}
                  className="absolute right-[5px] top-[5px] grid h-11 w-11 place-items-center rounded-[9px] bg-navy text-white transition-colors hover:bg-teal"
                >
                  {changing ? <Check size={20} aria-hidden="true" /> : <ArrowUp size={20} aria-hidden="true" />}
                </button>
              </div>
            )}
          </>
        )}
      </form>
    </Window>
  );
};

export default ChatForm;
