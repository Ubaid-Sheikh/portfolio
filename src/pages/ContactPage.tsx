import { useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Loader2, Send } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { profile } from "@/data/portfolio";

const code = `await sendMessage({
  to: "${profile.email}",
  subject: "Your project",
  message: "A few lines are enough",
});

// I will reply to your email`;

const emptyForm = { name: "", email: "", subject: "", message: "" };

type Status = { type: "idle" | "sending" | "sent" } | { type: "failed"; reason: string };

const ContactPage = () => {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const isSending = status.type === "sending";

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status.type !== "idle") setStatus({ type: "idle" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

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
          name: form.name,
          email: form.email,
          from_email: form.email,
          title: form.subject,
          message: form.message,
          to_email: import.meta.env.VITE_RECIPIENT_EMAIL,
        },
        { publicKey },
      );
      setForm(emptyForm);
      setStatus({ type: "sent" });
    } catch (error) {
      const text = (error as { text?: string } | null)?.text;
      setStatus({ type: "failed", reason: text ? `The email service answered: ${text}.` : "The email service didn't respond." });
    }
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(
    form.name ? `${form.message}\n\n${form.name}` : form.message,
  )}`;

  return (
    <PageLayout
      title={["Write to me"]}
      intro="Tell me about the work, or just the idea. A few lines are enough to start."
      file="contact.ts"
      code={code}
    >
      <section className="section ground-contact">
        <div className="shell grid gap-x-[clamp(40px,8vw,150px)] gap-y-16 lg:grid-cols-[1.6fr_1fr]">
          <form onSubmit={handleSubmit} className="space-y-9">
            <div className="grid gap-9 sm:grid-cols-2">
              <label className="block">
                <span className="block text-gold">Your name</span>
                <input className="field" name="name" autoComplete="name" required value={form.name} onChange={handleChange} disabled={isSending} />
              </label>
              <label className="block">
                <span className="block text-gold">Your email</span>
                <input className="field" type="email" name="email" autoComplete="email" required value={form.email} onChange={handleChange} disabled={isSending} />
              </label>
            </div>
            <label className="block">
              <span className="block text-gold">Subject</span>
              <input className="field" name="subject" required value={form.subject} onChange={handleChange} disabled={isSending} />
            </label>
            <label className="block">
              <span className="block text-gold">Message</span>
              <textarea className="field resize-y" name="message" rows={7} required value={form.message} onChange={handleChange} disabled={isSending} />
            </label>

            <button type="submit" className="btn btn-gold" disabled={isSending}>
              {isSending ? <Loader2 size={18} strokeWidth={1.75} className="animate-spin" aria-hidden="true" /> : <Send size={18} strokeWidth={1.75} aria-hidden="true" />}
              {isSending ? "Sending message" : "Send message"}
            </button>

            <div role="status" className="min-h-[3.3em] max-w-[60ch]">
              {status.type === "sent" && <p className="font-medium text-gold">Message sent. I'll reply to your email.</p>}
              {status.type === "failed" && (
                <p>
                  <span className="text-error">Your message was not sent. {status.reason}</span>{" "}
                  <a href={mailto} className="underlined font-medium">
                    Send it from your own email app
                  </a>{" "}
                  instead. Your text is already filled in.
                </p>
              )}
            </div>
          </form>

          <dl className="space-y-7">
            <div>
              <dt className="text-gold">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="underlined inline-flex min-h-[44px] items-center break-all text-lg font-medium hover:text-gold">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-gold">Phone</dt>
              <dd>
                <a href={profile.phoneHref} className="underlined inline-flex min-h-[44px] items-center text-lg font-medium hover:text-gold">
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-gold">Location</dt>
              <dd className="mt-1 text-lg font-medium">{profile.location}</dd>
            </div>
          </dl>
        </div>
      </section>
    </PageLayout>
  );
};

export default ContactPage;
