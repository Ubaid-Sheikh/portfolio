import { useState } from "react";
import emailjs from "@emailjs/browser";
import PageLayout from "@/components/PageLayout";
import Channels from "@/components/contact/Channels";
import ChatForm from "@/components/contact/ChatForm";
import Draft from "@/components/contact/Draft";
import { emptyAnswers, type Field, type Status } from "@/components/contact/steps";
import Unfold from "@/components/motion/Unfold";
import { profile } from "@/data/portfolio";

const code = `await sendMessage({
  to: "${profile.email}",
  subject: "Your project",
  message: "A few lines are enough",
});

// I will reply to your email`;

const ContactPage = () => {
  const [answers, setAnswers] = useState(emptyAnswers);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>({ type: "idle" });

  const change = (field: Field, value: string) => {
    setAnswers((current) => ({ ...current, [field]: value }));
    setStatus((current) => (current.type === "failed" ? { type: "idle" } : current));
  };

  const send = async () => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ type: "failed", reason: "The form isn't connected to email yet." });
      return;
    }

    setStatus({ type: "sending" });
    try {
      // These names must match the fields in the EmailJS template.
      await emailjs.send(
        serviceId,
        templateId,
        {
          name: answers.name,
          email: answers.email,
          from_email: answers.email,
          title: answers.subject,
          message: answers.message.trim(),
          to_email: import.meta.env.VITE_RECIPIENT_EMAIL,
        },
        { publicKey },
      );
      setStatus({ type: "sent" });
    } catch (error) {
      const text = (error as { text?: string } | null)?.text;
      setStatus({ type: "failed", reason: text ? `The email service answered: ${text}.` : "The email service didn't respond." });
    }
  };

  const reset = () => {
    setAnswers(emptyAnswers);
    setStep(0);
    setStatus({ type: "idle" });
  };

  return (
    <PageLayout
      title="Write to me"
      intro="Answer four short questions in the chat below. I'll reply by email."
      file="contact.ts"
      code={code}
    >
      <Unfold openAt="start 45%" cursor="You" className="dots-light bg-teal text-white">
        <div className="shell py-[clamp(64px,8vw,128px)]">
          <h2 className="sr-only">Send me a message</h2>
          <div className="grid items-center gap-x-[clamp(28px,4vw,72px)] text-charcoal lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <ChatForm answers={answers} step={step} status={status} onChange={change} onStep={setStep} onSend={send} onReset={reset} />
            <div className="hidden lg:block">
              <Draft answers={answers} step={step} status={status} />
            </div>
          </div>
          <div className="on-dark mt-[clamp(56px,7vw,112px)]">
            <h2 className="display-md mb-7 !text-white">Or reach me directly</h2>
            <Channels />
          </div>
        </div>
      </Unfold>
    </PageLayout>
  );
};

export default ContactPage;
