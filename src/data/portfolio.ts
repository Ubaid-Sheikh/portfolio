export const profile = {
  name: "Ubaidullah",
  /** Under my name on the home page. */
  headline: "Full Stack Software Developer",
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
      "A complete email platform for companies, with a web client in the class of Outlook, Thunderbird and Gmail. I wrote the webmail interface from scratch in React.",
    details: [
      "Sends, receives, filters and stores mail, with spam and virus scanning",
      "S/MIME encryption, and a mail archive for each user",
      "Secure sign-in with CAPTCHA, location rules, app passwords and Face ID",
      "Mailbox migration from other mail platforms, Active Directory sync and bulk user creation",
      "An admin portal with audit logs and IP blocking",
    ],
    tools: ["React.js", "Python", "Bash", "PostgreSQL", "Nginx", "Postfix", "Dovecot", "Amavis", "ClamAV", "HAProxy"],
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
      "Build backend services and real-time systems with Node.js, Python, PostgreSQL, Redis and RabbitMQ",
      "Designed and ran a main server with a backup that can take over, using PostgreSQL replication, GlusterFS and HAProxy, and practiced the switch",
      "Made the platform harder to attack: a certificate-protected admin portal, sign-in CAPTCHA, location rules and automatic IP blocking",
      "Built mail archiving, app passwords, the backend for Face ID sign-in, audit dashboards with security alerts, and daily email summaries written by AI",
      "Made a repeatable deployment kit that installs everything, scans for leaked secrets and checks for unexpected changes",
      "Built the React webmail interface, extended the mail servers, and added voice and video calls with LiveKit",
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
  { title: "Languages", tools: ["JavaScript", "TypeScript", "Python", "Swift", "Bash", "SQL", "C++"] },
  {
    title: "Frontend",
    tools: ["React.js", "Next.js", "Redux", "Zustand", "TanStack Query", "Tailwind CSS"],
  },
  { title: "Backend", tools: ["Node.js", "Express.js", "REST APIs", "WebSockets", "JWT and OAuth"] },
  { title: "Data and storage", tools: ["PostgreSQL", "MongoDB", "Redis", "Memcached", "MinIO", "GlusterFS"] },
  {
    title: "Infrastructure",
    tools: ["Microservices", "RabbitMQ", "HAProxy", "Nginx", "Linux and Debian", "systemd", "Docker", "Active Directory", "LiveKit"],
  },
  { title: "Mail", tools: ["Postfix", "Dovecot", "Amavis", "ClamAV", "SMTP and IMAP", "DKIM, SPF and DMARC"] },
  {
    title: "Security",
    tools: ["S/MIME and PKI", "mTLS", "nftables", "Fail2ban", "Turnstile CAPTCHA", "Rate limiting", "Audit logging"],
  },
];

/** Which of the tools above each piece of work used. */
export const toolUsage = [
  {
    label: "Email platform",
    tools: [
      "React.js", "Python", "Bash", "PostgreSQL", "HAProxy", "Nginx", "Active Directory", "Postfix", "Dovecot",
      "Amavis", "ClamAV", "SMTP and IMAP", "S/MIME and PKI", "Turnstile CAPTCHA", "Audit logging",
    ],
  },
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
