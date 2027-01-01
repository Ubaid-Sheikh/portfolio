export const profile = {
  name: "Ubaidullah",
  role: "Full Stack Developer",
  company: "QuantumRonics",
  location: "Rawalpindi, Pakistan",
  email: "ubaidsheikh700@gmail.com",
  phone: "+92 321 9509045",
  phoneHref: "tel:+923219509045",
  github: "https://github.com/Ubaid-Sheikh",
  linkedin: "https://www.linkedin.com/in/ubaid018",
  instagram: "https://www.instagram.com/ubaid.exe",
  instagramName: "@ubaid.exe",
  whatsapp: "https://wa.me/923219509045",
  resume: "/resume.pdf",
};

export type ArtKind = "email" | "chat" | "exchange" | "shield";

export interface Project {
  id: string;
  title: string;
  context: string;
  summary: string;
  details: string[];
  tools: string[];
  art: ArtKind;
}

export const projects: Project[] = [
  {
    id: "email",
    title: "Enterprise email platform",
    context: "Built at QuantumRonics",
    summary:
      "A full email client in the class of Outlook, Thunderbird and Gmail. I customized iRedMail and SOGo, then replaced the SOGo screens with a webmail interface written from scratch in React.",
    details: [
      "S/MIME encryption for signed and private mail",
      "Mailbox migration from Zimbra and Microsoft Exchange",
      "Active Directory sync and bulk user creation",
      "A customized admin portal",
    ],
    tools: ["React.js", "AngularJS", "Python", "Objective-C", "Nginx", "Postfix", "Amavis", "ClamAV"],
    art: "email",
  },
  {
    id: "collaboration",
    title: "Real-time collaboration platform",
    context: "Built at QuantumRonics, for web and iOS",
    summary:
      "A Slack-like platform with workspaces, channels, messaging, file sharing and calls. It runs as microservices on Debian servers.",
    details: [
      "Background events handled through RabbitMQ, with a shared Redis cache",
      "HAProxy load balancing and PostgreSQL clustering in production",
      "LiveKit voice and video, moved over from an earlier MediaSoup version",
      "A Swift app for iPhone with push notifications and live updates",
    ],
    tools: ["Node.js", "Express.js", "PostgreSQL", "Redis", "RabbitMQ", "MinIO", "HAProxy", "LiveKit", "Swift"],
    art: "chat",
  },
  {
    id: "exchange",
    title: "Cryptocurrency exchange app",
    context: "Built at QuantumRonics, for iOS",
    summary:
      "An iPhone app for a crypto exchange that runs on a customized OpenDAX system. People can trade, manage wallets and watch prices change live.",
    details: [
      "Wallet management and trading screens",
      "Live market data and charts",
      "Sign-in and portfolio tracking",
      "API design worked out together with the backend team",
    ],
    tools: ["Swift", "REST APIs", "OpenDAX"],
    art: "exchange",
  },
  {
    id: "trapshield",
    title: "TrapShield",
    context: "Final year project, Comsats University",
    summary:
      "A cybersecurity dashboard that reads network traffic in real time, then detects and filters malicious requests.",
    details: [
      "Three Random Forest models trained on a custom dataset",
      "Covers OS command injection, SQL injection and cross-site scripting",
      "Live traffic view for the person on watch",
    ],
    tools: ["React.js", "Node.js", "Express.js", "MongoDB"],
    art: "shield",
  },
];

export const moreProjects = [
  {
    title: "Hitechie",
    description: "A job portal. I was a core backend developer.",
    context: "RTechnologies",
  },
  {
    title: "Check-in",
    description: "An app that shows you who else has checked in at the same place. I worked on the backend.",
    context: "RTechnologies",
  },
  {
    title: "Kratos",
    description: "A live story-mode game app. I worked on the backend.",
    context: "RTechnologies",
  },
];

export const experience = [
  {
    company: "QuantumRonics",
    role: "Full Stack Developer",
    period: "February 2026 to now",
    summary: "I work on the company's email, collaboration and cryptocurrency exchange products.",
    points: [
      "Build backend services and real-time systems with Node.js, PostgreSQL, Redis and RabbitMQ",
      "Design microservices and run production on Debian servers, with HAProxy load balancing and PostgreSQL clustering",
      "Added voice and video calls with LiveKit",
      "Customized the iRedMail and SOGo mail stack and built its React webmail interface",
      "Built two iOS apps in Swift: one for the collaboration platform, one for the exchange",
    ],
  },
  {
    company: "RTechnologies",
    role: "MERN Stack Developer Intern",
    period: "November 2025 to February 2026",
    summary: "I was a core backend developer on client projects, including Hitechie, Check-in and Kratos.",
    points: [
      "Built a collaborative whiteboard that updates for everyone in real time",
      "Built an admin dashboard with live analytics and role-based access, using WebSockets",
      "Improved the company website: interface, production bug fixes and frontend speed",
      "Took part in code reviews, sprint planning and deployments",
    ],
  },
];

export const toolGroups = [
  { title: "Languages", tools: ["JavaScript", "TypeScript", "Python", "C++", "Swift"] },
  {
    title: "Frontend",
    tools: ["React.js", "Next.js", "Redux", "Zustand", "TanStack Query", "Tailwind CSS"],
  },
  { title: "Backend", tools: ["Node.js", "Express.js", "REST APIs", "WebSockets", "JWT and OAuth"] },
  { title: "Data and storage", tools: ["PostgreSQL", "MongoDB", "Redis", "MinIO"] },
  {
    title: "Infrastructure",
    tools: ["Microservices", "RabbitMQ", "HAProxy", "Linux and Debian", "Docker", "Active Directory", "LiveKit"],
  },
];

/** Which of the tools above each piece of work used. */
export const toolUsage = [
  { label: "Email platform", tools: ["React.js", "Python", "Active Directory"] },
  {
    label: "Collaboration platform",
    tools: [
      "Node.js", "Express.js", "PostgreSQL", "Redis", "RabbitMQ", "MinIO", "HAProxy",
      "Linux and Debian", "Microservices", "LiveKit", "REST APIs", "Swift",
    ],
  },
  { label: "Exchange app", tools: ["Swift", "REST APIs"] },
  { label: "TrapShield", tools: ["React.js", "Node.js", "Express.js", "MongoDB"] },
  { label: "This website", tools: ["React.js", "TypeScript", "Tailwind CSS"] },
];

export const education = {
  degree: "Bachelor of Cyber Security",
  school: "Comsats University, Islamabad",
  period: "September 2021 to September 2025",
};

export const certifications = ["CCNAv7: Introduction to Networks", "Microsoft Office Specialist: Word 2016"];

export const languages = ["English", "Urdu", "Punjabi"];

/** What each part of the chat platform does when a message is sent. */
export const systemParts = [
  { id: "app", name: "Your app", text: "You press send in the browser or on the iPhone. The app keeps a live connection to the server." },
  { id: "proxy", name: "HAProxy", text: "HAProxy picks a server that has room, so no single one carries all the traffic." },
  { id: "node", name: "Node.js", text: "A small Node.js service checks who you are and handles the message. Several run side by side." },
  { id: "db", name: "PostgreSQL", text: "The message is saved in a PostgreSQL cluster, so it's still there tomorrow." },
  { id: "cache", name: "Redis", text: "Redis keeps the busy data close, so the next person gets it quickly." },
  { id: "queue", name: "RabbitMQ", text: "Slower jobs, like push notifications, wait in RabbitMQ and run in the background." },
  { id: "team", name: "Your team", text: "Everyone in the channel sees it right away, without refreshing." },
] as const;

export type SystemPart = (typeof systemParts)[number]["id"];
