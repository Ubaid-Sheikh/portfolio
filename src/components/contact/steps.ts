import { profile } from "@/data/portfolio";

export type Field = "name" | "email" | "subject" | "message";
export type Answers = Record<Field, string>;
export type Status = { type: "idle" | "sending" | "sent" } | { type: "failed"; reason: string };

export const emptyAnswers: Answers = { name: "", email: "", subject: "", message: "" };

interface Step {
  field: Field;
  label: string;
  ask: (answers: Answers) => string;
}

/** The questions, in the order the chat asks them. */
export const steps: Step[] = [
  { field: "name", label: "Your name", ask: () => `Hi, I'm ${profile.name}. What's your name?` },
  { field: "email", label: "Your email", ask: ({ name }) => `Nice to meet you, ${name.trim()}. Which email should I reply to?` },
  { field: "subject", label: "Subject", ask: () => "What is it about? Pick one, or type your own." },
  { field: "message", label: "Your message", ask: () => "Tell me more. A few lines are enough." },
];

export const subjects = ["A web app", "Chat or calls", "An email system", "A job", "Just saying hi"];
