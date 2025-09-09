import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { HashRouter, Routes, Route, NavLink,useLocation} from "react-router-dom";
import {
Code, Wrench, GitBranch, Cpu, ExternalLink, Github, Linkedin, Mail, Filter, Copy, Check, Star,MessageCircle, Send, X, Bot,Wand2, Sparkles
} from "lucide-react"


/* ---------- Site content & theme ---------- */
const SITE = {
  name: "Roshni Kobula Raja",
  role: "Computer Science Graduate Student",
  tagline: "I build simple, useful tools with ML and web tech.",
  email: "rkobularaja@binghamton.edu",
  github: "https://github.com/roshni2020",
  linkedin: "https://www.linkedin.com/in/roshni-kobula-raja",
  resumeUrl: "/resume.pdf", // you can swap to Google Drive if you prefer
  accent: "sky", // "sky" | "indigo" | "emerald" | "violet"
  projects: [
    {
      title: "AI Sentiment on Conflict Tweets",
      tags: ["NLP", "Streamlit", "LogReg", "RandomForest"],
      description: "Interactive app that scores and visualizes tweet sentiment.",
      link: "#",
      github: "#",
    },
    {
      title: "Music Genre Classification",
      tags: ["KNN", "scikit-learn", "NumPy", "Pandas"],
      description: "KNN pipeline for audio features; ~82% accuracy.",
      link: "#",
      github: "#",
    },
    {
      title: "CCTV Anomaly Detection",
      tags: ["LSTM", "Video", "Python"],
      description: "Detects unusual events in short clips with LSTM.",
      link: "#",
      github: "#",
    },
  ],
  certs: [
    { name: "AWS Cloud Practitioner", issuer: "AWS", date: "Expected Sep 2025" },
    { name: "Robotic Process Automation", issuer: "UiPath", date: "2023" },
  ],
};

const ACCENTS = {
  sky: {
    ring: "ring-sky-400/30",
    text: "text-sky-700",
    bgSoft: "bg-sky-50",
    btn: "bg-sky-600 hover:bg-sky-700 focus:ring-sky-400",
    chip: "bg-sky-50",
    chipActive: "bg-sky-100 border-sky-300 text-sky-900",
  },
  indigo: {
    ring: "ring-indigo-400/30",
    text: "text-indigo-700",
    bgSoft: "bg-indigo-50",
    btn: "bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-400",
    chip: "bg-indigo-50",
    chipActive: "bg-indigo-100 border-indigo-300 text-indigo-900",
  },
  emerald: {
    ring: "ring-emerald-400/30",
    text: "text-emerald-700",
    bgSoft: "bg-emerald-50",
    btn: "bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-400",
    chip: "bg-emerald-50",
    chipActive: "bg-emerald-100 border-emerald-300 text-emerald-900",
  },
  violet: {
    ring: "ring-violet-400/30",
    text: "text-violet-700",
    bgSoft: "bg-violet-50",
    btn: "bg-violet-600 hover:bg-violet-700 focus:ring-violet-400",
    chip: "bg-violet-50",
    chipActive: "bg-violet-100 border-violet-300 text-violet-900",
  },
};

const SECTION_BG = {
  home: "bg-amber-50",
  skills: "bg-sky-50",
  certs: "bg-emerald-50",
  projects: "bg-violet-50/60",
  experience: "bg-indigo-50/70",
  contact: "bg-rose-50/70",
};

function Divider() {
  return (
    <div className="h-px w-full bg-gradient-to-r from-transparent via-neutral-200 to-transparent" />
  );
}

/* ---------- Reusable Buttons ---------- */
function AccentButton({ href = "#", children }) {
  const A = ACCENTS[SITE.accent];
  return (
    <a
      href={href}
      target={href?.startsWith("http") || href?.startsWith("mailto") || href?.startsWith("/") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-white shadow-sm ${A.btn} focus:outline-none focus:ring-4 ${A.ring} transition active:scale-[0.98]`}
    >
      {children}
    </a>
  );
}

function GhostButton({ href = "#", children }) {
  return (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer" : undefined}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-200 bg-white/70 hover:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-300 transition shadow-sm"
    >
      {children}
    </a>
  );
}

/* ---------- Small UI helpers ---------- */
function Chip({ active, children, onClick }) {
  const A = ACCENTS[SITE.accent];
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 text-xs rounded-full border transition ${
        active ? `${A.chipActive} border` : `border-neutral-200 ${A.chip}`
      } hover:shadow-sm`}
    >
      {children}
    </button>
  );
}

/* ---------- Navbar (router-aware) ---------- */
function Navbar() {
  const A = ACCENTS[SITE.accent];
  const linkBase = "px-3 py-1.5 rounded-lg text-sm border transition";
  return (
    <nav className="fixed top-0 left-0 right-0 bg-gradient-to-b from-white/90 to-white/70 backdrop-blur border-b border-neutral-200 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-3 flex items-center gap-6">
        <NavLink to="/" className="font-semibold tracking-tight hover:opacity-80">
          {SITE.name}
        </NavLink>
        <div className="hidden sm:flex gap-2">
          {[
            { to: "/skills", label: "Skills" },
            { to: "/projects", label: "Projects" },
            { to: "/experience", label: "Experience" },
            { to: "/certifications", label: "Certifications" },
            { to: "/contact", label: "Contact" },
          ].map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `${linkBase} ${
                  isActive
                    ? `text-white ${A.btn} border-transparent shadow`
                    : "text-neutral-700 border-transparent hover:bg-neutral-100"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
        <div className="ml-auto hidden sm:flex items-center gap-2">
          <AccentButton href={SITE.resumeUrl}><Star className="w-4 h-4" /> Resume</AccentButton>
        </div>
      </div>
    </nav>
  );
}

/* ---------- Pages ---------- */
function HomePage() {
  const A = ACCENTS[SITE.accent];
  return (
    <section className={`pt-2 rounded-3xl p-12 md:p-16 ${SECTION_BG.home} ring-1 ring-neutral-200/70 shadow-md min-h-[80vh]`}>
      <div className="grid md:grid-cols-2 gap-16 xl:gap-20 items-center">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <span className={`inline-flex items-center gap-2 text-xs px-2.5 py-1 rounded-full bg-white/70 border border-neutral-200 ${A.ring}`}>
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" /> Open to internships
          </span>
          <h1 className={`mt-3 text-6xl md:text-7xl font-extrabold tracking-tight leading-tight ${A.text}`}>{SITE.name}</h1>
          <p className="mt-2 text-lg">{SITE.role}</p>
          <p className="mt-4 text-neutral-700 max-w-prose">{SITE.tagline}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <AccentButton href={`mailto:${SITE.email}`}><Mail className="w-4 h-4"/> Email</AccentButton>
            <GhostButton href={SITE.github}><Github className="w-4 h-4"/> GitHub</GhostButton>
            <GhostButton href={SITE.linkedin}><Linkedin className="w-4 h-4"/> LinkedIn</GhostButton>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.1 }} className="flex justify-center">
          <motion.img
            src="/gibli-image.png"
            alt="Roshni in Ghibli style"
            className="rounded-[28px] shadow-xl max-h-[640px] w-auto object-contain"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}

function SkillsPage() {
  const widgets = [
    { title: "Languages", icon: <Code className="w-5 h-5" />, items: ["Python", "C", "C++", "SQL", "R", "HTML/CSS", "Flask"] },
    { title: "Framework & Tools", icon: <Wrench className="w-5 h-5" />, items: ["Django", "Android Studio", "UiPath", "Figma", "Streamlit"] },
    { title: "Methodologies", icon: <GitBranch className="w-5 h-5" />, items: ["Agile", "Scrum", "SDLC"] },
    { title: "Technical Skills", icon: <Cpu className="w-5 h-5" />, items: ["Data Analysis", "Machine Learning", "API Integration", "LLMs (BERT, OpenAI)", "Microsoft Office"] },
  ];

  return (
    <section className={`rounded-3xl p-10 md:p-12 ${SECTION_BG.skills} ring-1 ring-neutral-200/70 shadow-md min-h-[72vh]`}>
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">Skills</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {widgets.map((cat) => (
          <div key={cat.title} className="rounded-2xl border border-neutral-200 bg-white/70 p-4 shadow-sm">
            <div className="flex items-center gap-2 font-semibold">{cat.icon}{cat.title}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <span key={item} className="px-3 py-1 text-xs rounded-full border border-neutral-200 bg-neutral-50">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectsPage() {
  const allTags = useMemo(() => Array.from(new Set(SITE.projects.flatMap(p => p.tags))).sort(), []);
  const [active, setActive] = useState("All");
  const filtered = useMemo(() => active === "All" ? SITE.projects : SITE.projects.filter(p => p.tags.includes(active)), [active]);
  const A = ACCENTS[SITE.accent];

  return (
    <section className={`rounded-3xl p-10 md:p-12 ${SECTION_BG.projects} ring-1 ring-neutral-200/70 shadow-md min-h-[72vh]`}>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="text-3xl md:text-4xl font-semibold">Projects</h2>
        <div className="flex items-center gap-2 text-sm text-neutral-600"><Filter className="w-4 h-4" /> Filter by tag</div>
      </div>

      {/* Filters */}
      <div className="mt-4 flex gap-2 flex-wrap">
        <Chip active={active === "All"} onClick={() => setActive("All")}>All</Chip>
        {allTags.map(t => (
          <Chip key={t} active={active === t} onClick={() => setActive(t)}>{t}</Chip>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-neutral-200/60 bg-white/70 p-4 hover:shadow-md transition"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="font-medium">{p.title}</div>
              <div className="flex items-center gap-2">
                {p.github && (
                  <a className="p-1 rounded-md hover:bg-neutral-100" href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github className="w-4 h-4"/></a>
                )}
                {p.link && (
                  <a className="p-1 rounded-md hover:bg-neutral-100" href={p.link} target="_blank" rel="noreferrer" aria-label="Live"><ExternalLink className="w-4 h-4"/></a>
                )}
              </div>
            </div>
            <p className="mt-2 text-sm text-neutral-700 line-clamp-3">{p.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 rounded-full border border-neutral-200/70 bg-neutral-50">{t}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ExperiencePage() {
  const items = [
    {
      title: "Data Analyst Intern – Kanini",
      time: "Aug–Oct 2023",
      bullets: [
        "Built NLP pipelines to classify and extract insights from documents.",
        "Developed a full‑stack document analysis app (Flask/Django).",
      ],
    },
    {
      title: "AI/ML Intern – Univ. of Texas at Dallas",
      time: "Jun–Aug 2022",
      bullets: [
        "Implemented KNN music genre classifier (~82% accuracy).",
        "Evaluated features and tuned hyperparameters for robustness.",
      ],
    },
  ];

  return (
    <section className={`rounded-3xl p-10 md:p-12 ${SECTION_BG.experience} ring-1 ring-neutral-200/70 shadow-md min-h-[72vh]`}>
      <h2 className="text-3xl md:text-4xl font-semibold">Experience</h2>
      <ol className="mt-6 relative border-s border-neutral-200 pl-6">
        {items.map((ex) => (
          <li key={ex.title} className="mb-8 last:mb-0">
            <div className="absolute -left-1.5 mt-1 h-3 w-3 rounded-full bg-white border border-neutral-300" />
            <div className="rounded-2xl border border-neutral-200 p-4 bg-white/70 shadow-sm">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="font-medium">{ex.title}</div>
                <div className="text-sm text-neutral-600">{ex.time}</div>
              </div>
              <ul className="mt-2 list-disc pl-5 text-sm text-neutral-700 space-y-1">
                {ex.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function CertificationsPage() {
  return (
    <section className={`rounded-3xl p-10 md:p-12 ${SECTION_BG.certs} ring-1 ring-neutral-200/70 shadow-md min-h-[72vh]`}>
      <h2 className="text-3xl md:text-4xl font-semibold">Certifications</h2>
      <div className="mt-4 grid sm:grid-cols-2 gap-4">
        {SITE.certs.map((c) => (
          <div key={c.name} className="rounded-2xl border border-neutral-200 p-4 bg-white/70 shadow-sm">
            <div className="font-medium">{c.name}</div>
            <div className="text-sm text-neutral-600">{c.issuer} • {c.date}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactPage() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };

  return (
    <section className={`rounded-3xl p-10 md:p-12 ${SECTION_BG.contact} ring-1 ring-neutral-200/70 shadow-md min-h-[72vh]`}>
      <h2 className="text-3xl md:text-4xl font-semibold">Contact</h2>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <AccentButton href={`mailto:${SITE.email}`}><Mail className="w-4 h-4"/> Say Hello</AccentButton>
        <GhostButton href={SITE.github}><Github className="w-4 h-4"/> View GitHub</GhostButton>
        <GhostButton href={SITE.linkedin}><Linkedin className="w-4 h-4"/> Connect</GhostButton>
        <button onClick={copy} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-200 bg-white/70 hover:bg-white focus:outline-none focus:ring-4 focus:ring-neutral-300 transition shadow-sm">
          {copied ? <Check className="w-4 h-4"/> : <Copy className="w-4 h-4"/>}
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>
    </section>
  );
}

function Chatbot() {
  const A = ACCENTS[SITE.accent];
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const greet = useMemo(() => {
    const lines = [
      `✨ Hey! I’m Roshni’s mini-assistant. Ask me about skills, projects, or how to contact her.`,
      `🧠 Hi! I know things about Roshni. Try “show your projects” or “what skills do you have?”`,
      `🌟 Hello! Curious about Roshni’s work? I can help with skills, experience, and more.`,
    ];
    return lines[Math.floor(Math.random() * lines.length)];
  }, []);
  const [messages, setMessages] = useState([{ role: "bot", text: greet }]);

  // Small knowledge base from SITE (no API)
  const kb = useMemo(() => {
    const skills = {
      languages: ["Python", "C", "C++", "SQL", "R", "HTML/CSS", "Flask"],
      tools: ["Django", "Android Studio", "UiPath", "Figma", "Streamlit"],
      methodologies: ["Agile", "Scrum", "SDLC"],
      technical: ["Data Analysis", "Machine Learning", "API Integration", "LLMs (BERT, OpenAI)", "Microsoft Office"],
    };
    const docs = [];
    docs.push({ title: "About", text: `${SITE.name} — ${SITE.role}. ${SITE.tagline}` });
    docs.push({ title: "Contact", text: `Email: ${SITE.email}. LinkedIn: ${SITE.linkedin}. GitHub: ${SITE.github}.` });
    docs.push({ title: "Certifications", text: SITE.certs.map(c => `${c.name} (${c.issuer}, ${c.date})`).join("; ") });
    // (Optional) If you later add SITE.experience, this will auto-include it:
    if (Array.isArray(SITE.experience)) {
      for (const e of SITE.experience) docs.push({ title: e.title, text: `${e.time}. ${e.bullets?.join(" ") || ""}` });
    }
    for (const p of SITE.projects) docs.push({ title: `Project: ${p.title}`, text: `${p.description} Tags: ${p.tags.join(", ")}.` });
    return { skills, docs };
  }, []);

  // Dynamic suggestions based on current page
  const suggestions = useMemo(() => {
    const path = location.pathname;
    if (path.includes("skills")) return ["Which languages do you use?", "Do you know Streamlit?", "Any ML experience?"];
    if (path.includes("projects")) return ["Show projects with NLP", "Link to GitHub?", "Which project used Streamlit?"];
    if (path.includes("experience")) return ["What did you do at Kanini?", "Tell me about UTD internship", "Any NLP work?"];
    if (path.includes("certifications")) return ["List your certs", "When is AWS CP?", "Any automation certs?"];
    return ["What skills do you have?", "Show your projects", "How can I contact you?"];
  }, [location.pathname]);

  // Tiny intent router + fallback keyword match
  const stop = new Set(["the","a","an","and","or","to","in","of","for","on","with","what","is","are","about","tell","me","you","your"]);
  const tokens = (s) => s.toLowerCase().replace(/[^a-z0-9+./-]/g, " ").split(/\s+/).filter(Boolean).filter(w => !stop.has(w));
  const intent = (q) => {
    const t = q.toLowerCase();
    if (/(email|contact)/.test(t)) return { type: "contact" };
    if (/linkedin/.test(t)) return { type: "linkedin" };
    if (/github/.test(t)) return { type: "github" };
    if (/(resume|cv)/.test(t)) return { type: "resume" };
    if (/skill|language|framework|tool|tech/.test(t)) return { type: "skills" };
    if (/project/.test(t)) return { type: "projects" };
    if (/(experience|intern|work)/.test(t)) return { type: "experience" };
    if (/(cert|certification)/.test(t)) return { type: "certs" };
    return { type: "search" };
  };
  const answer = (q) => {
    const { type } = intent(q);
    if (type === "contact")  return `📧 Email: ${SITE.email}`;
    if (type === "linkedin") return `🔗 LinkedIn: ${SITE.linkedin}`;
    if (type === "github")  return `🐙 GitHub: ${SITE.github}`;
    if (type === "resume")  return `📄 Resume: ${SITE.resumeUrl}`;
    if (type === "skills") {
      const s = kb.skills;
      return `✨ **Skills**
• Languages: ${s.languages.join(", ")}
• Framework & Tools: ${s.tools.join(", ")}
• Methodologies: ${s.methodologies.join(", ")}
• Technical: ${s.technical.join(", ")}`;
    }
    if (type === "projects")
      return SITE.projects.map(p => `• ${p.title} — ${p.description} (Tags: ${p.tags.join(", ")})`).join("\n");
    if (type === "experience")
      return Array.isArray(SITE.experience)
        ? SITE.experience.map(e => `• ${e.title} (${e.time}) — ${e.bullets?.join(" ") || ""}`).join("\n")
        : "Check the Experience page for details.";
    if (type === "certs")
      return SITE.certs.map(c => `• ${c.name} — ${c.issuer} (${c.date})`).join("\n");

    // fallback: tiny keyword match over docs
    const qset = new Set(tokens(q));
    const scored = kb.docs
      .map(d => ({ d, score: tokens(d.text).reduce((acc, w) => acc + (qset.has(w) ? 1 : 0), 0) }))
      .sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 2).map(s => `• ${s.d.title}: ${s.d.text}`).join("\n");
    return top || "Try asking about skills, projects, experience, certifications, or contact.";
  };

  const send = (preset) => {
    const q = (preset ?? input).trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: answer(q) }]);
      setTyping(false);
    }, 450);
  };

  return (
    <div>
      {/* Floating open button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className={`fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-2xl text-white shadow-lg ${ACCENTS[SITE.accent].btn}`}
          aria-label="Open chatbot"
        >
          <Wand2 className="w-5 h-5" /> Ask Roshni
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 w-[92vw] max-w-[420px] h-[560px] rounded-2xl bg-white border border-neutral-200 shadow-2xl flex flex-col">
          <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold">
              <div className="h-6 w-6 rounded-full bg-gradient-to-br from-sky-400 to-violet-500 grid place-items-center text-white">
                <Bot className="w-4 h-4"/>
              </div>
              Roshni Assistant
            </div>
            <button onClick={() => setOpen(false)} className="p-1 rounded-md hover:bg-neutral-100" aria-label="Close">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] ${m.role === "user" ? "ml-auto" : ""}`}>
                <div className={`${m.role === "user" ? "bg-sky-600 text-white" : "bg-neutral-100 text-neutral-900"} px-3 py-2 rounded-2xl whitespace-pre-wrap shadow-sm`}>
                  {m.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="max-w-[85%]">
                <div className="bg-neutral-100 text-neutral-900 px-3 py-2 rounded-2xl shadow-sm inline-flex items-center gap-1">
                  <Sparkles className="w-4 h-4" />
                  <span className="animate-pulse">typing…</span>
                </div>
              </div>
            )}

            {!messages.find(m => m.role === "user") && (
              <div className="flex gap-2 flex-wrap">
                {suggestions.map(s => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="px-3 py-1 text-xs rounded-full border border-neutral-200 bg-neutral-50 hover:bg-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-3 border-t border-neutral-200 flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about skills, projects, experience, contact…"
              className="flex-1 px-3 py-2 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-300"
            />
            <button
              onClick={() => send()}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-xl text-white ${A.btn}`}
              aria-label="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Layout ---------- */
function Layout({ children }) {
  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="pt-24" />
        {children}
        <div className="my-10"><Divider /></div>
        <footer className="py-10 text-sm text-neutral-600">© {new Date().getFullYear()} {SITE.name}</footer>
      </main>
      <Chatbot />
    </div>
  );
}

/* ---------- App (Router) ---------- */
export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

function NotFound() {
  return (
    <section className="rounded-3xl p-6 bg-neutral-50 ring-1 ring-neutral-200/70">
      <h2 className="text-3xl md:text-4xl font-semibold">Page not found</h2>
      <p className="mt-2 text-neutral-700">The page you’re looking for doesn’t exist.</p>
    </section>
  );
}

