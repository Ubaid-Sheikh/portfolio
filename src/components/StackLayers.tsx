/* eslint-disable react-refresh/only-export-components */
import { ArrowRight, Hash, Phone, Radio, Send } from "lucide-react";
import Code from "@/components/Code";
import Window from "@/components/Window";

/* One window for each layer of the chat platform. Illustrations, not screenshots. */

const messages = [
  { name: "Ayesha", text: "The new build is on staging.", mine: false },
  { name: "Hamza", text: "Testing calls now.", mine: false },
  { name: "You", text: "Great, I'll watch the queue.", mine: true },
];

const Interface = () => (
  <Window title="Interface" note="React" className="h-full">
    <div className="grid h-full grid-cols-[150px_1fr] text-[15px]">
      <div className="space-y-1 border-r border-gold/15 p-3">
        {["general", "backend", "design", "release"].map((channel) => (
          <p
            key={channel}
            className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 leading-none ${channel === "backend" ? "bg-sapphire font-medium" : "text-haze"}`}
          >
            <Hash size={14} strokeWidth={1.75} /> {channel}
          </p>
        ))}
      </div>
      <div className="flex flex-col p-4">
        <div className="flex items-center justify-between border-b border-gold/15 pb-3">
          <p className="font-semibold leading-none">backend</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1.5 text-sm font-medium leading-none text-midnight">
            <Phone size={13} /> Join call
          </span>
        </div>
        <div className="flex-1 space-y-3 pt-4">
          {messages.map(({ name, text, mine }) => (
            <div key={name} className={mine ? "flex justify-end" : undefined}>
              <p className={`w-fit rounded-xl px-3.5 py-2 leading-snug ${mine ? "bg-gold text-midnight" : "bg-navy"}`}>
                {!mine && <span className="block text-sm text-gold">{name}</span>}
                {text}
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-lg border border-haze/30 px-3.5 py-2.5 text-haze">
          Message #backend <Send size={16} className="text-gold" />
        </div>
      </div>
    </div>
  </Window>
);

const events = [
  ["message.new", "#backend"],
  ["typing.start", "Ayesha"],
  ["call.joined", "Hamza"],
  ["price.update", "BTC / USDT"],
  ["message.read", "#design"],
  ["file.shared", "#release"],
];

const Live = () => (
  <Window title="Live updates" note="WebSockets" className="h-full">
    <div className="flex h-full flex-col justify-between p-4 font-mono text-[15px]">
      <p className="flex items-center gap-2 pb-2 text-gold">
        <Radio size={17} strokeWidth={1.75} /> connected
      </p>
      {events.map(([event, target], i) => (
        <p
          key={event}
          className="live-row flex justify-between rounded-lg px-3.5 py-2.5 leading-none"
          style={{ animationDelay: `${i * 0.7}s` }}
        >
          <span>{event}</span>
          <span className="text-haze">{target}</span>
        </p>
      ))}
    </div>
  </Window>
);

const serviceCode = `app.post("/messages", requireAuth, async (req, res) => {
  const message = await saveMessage(req.body);

  // Everyone in the channel sees it right away
  io.to(message.channel).emit("message.new", message);

  // Slower work can wait its turn
  await queue.publish("message.created", message);

  res.status(201).json(message);
});`;

const Services = () => (
  <Window title="Services" note="Node.js" className="h-full">
    <Code code={serviceCode} className="p-5 text-[14.5px]" />
  </Window>
);

const jobs = ["Push to phones", "Scan the file", "Make a preview", "Send the email"];

const Queue = () => (
  <Window title="Queue" note="RabbitMQ" className="h-full">
    <div className="flex h-full flex-col justify-between gap-3 p-5 text-[15px]">
      {jobs.map((job, i) => (
        <div key={job} className="grid flex-1 grid-cols-[1fr_28px_128px] items-center gap-3">
          <div className="flex h-full max-h-[54px] items-center gap-2 overflow-hidden rounded-lg bg-navy px-2.5">
            {Array.from({ length: 5 }, (_, slot) => (
              <span
                key={slot}
                className={`queue-item h-7 flex-1 rounded ${slot < 4 - i ? "bg-gold" : "bg-haze/15"}`}
                style={{ animationDelay: `${slot * -0.25 - i * 0.4}s` }}
              />
            ))}
          </div>
          <ArrowRight size={20} strokeWidth={1.5} className="text-gold" />
          <span>{job}</span>
        </div>
      ))}
    </div>
  </Window>
);

const rows = [
  ["4812", "backend", "Ayesha", "The new build is on…"],
  ["4813", "backend", "Hamza", "Testing calls now."],
  ["4814", "backend", "You", "Great, I'll watch th…"],
  ["4815", "design", "Sara", "New icons are ready."],
  ["4816", "release", "Ali", "Shipping at five."],
];

const Database = () => (
  <Window title="Database" note="PostgreSQL" className="h-full">
    <div className="flex h-full flex-col p-5 text-[15px]">
      <div className="grid grid-cols-[62px_90px_84px_1fr] gap-x-2 border-b border-gold/40 pb-2.5 text-gold">
        {["id", "channel", "author", "text"].map((column) => (
          <span key={column}>{column}</span>
        ))}
      </div>
      {rows.map((row) => (
        <div key={row[0]} className="grid flex-1 grid-cols-[62px_90px_84px_1fr] items-center gap-x-2 border-b border-haze/15">
          {row.map((cell, i) => (
            <span key={i} className={`truncate ${i === 0 ? "text-haze" : ""}`}>
              {cell}
            </span>
          ))}
        </div>
      ))}
      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center text-sm font-medium">
        <span className="rounded-lg bg-gold py-2 text-midnight">Primary</span>
        <span className="rounded-lg bg-sapphire py-2">Replica</span>
        <span className="rounded-lg bg-sapphire py-2">Replica</span>
      </div>
    </div>
  </Window>
);

/** Front to back, in the same order as `stackSteps`. */
export const stackLayers = [Interface, Live, Services, Queue, Database];
