import { motion } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  ArrowUpRight,
  Trophy,
  Bot,
  Cpu,
  Database,
  GraduationCap,
  Sparkles,
  Dumbbell,
  Code2,
  Wrench,
  BrainCircuit,
  Layers,
  ExternalLink,
  ChevronRight,
  Music,
  Globe2,
} from "lucide-react";
import { Navbar } from "../components/Navbar";

/* ------------------------------------------------------------------ */
/*  Animation presets                                                   */
/* ------------------------------------------------------------------ */
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

const staggerChild = (i: number) => ({
  ...fadeUp,
  transition: { duration: 0.5, delay: i * 0.07 },
});

/* ------------------------------------------------------------------ */
/*  Data                                                                */
/* ------------------------------------------------------------------ */
const projects = [
  {
    title: "Pulse Hub",
    tagline: "AI-Powered Productivity Desktop App",
    icon: Bot,
    gradient: "from-violet-500 to-fuchsia-500",
    accentBg: "bg-violet-50",
    accentBorder: "border-violet-200",
    accentText: "text-violet-700",
    body: "A desktop app that integrates Google Calendar, Gmail, and Google Fit APIs. It features an AI advisor built on the Gemini API that analyses your heart rate, activity, and fitness stats to intelligently optimise your schedules, recovery, diet, and workouts. I also wrote a local command parser so common actions work offline.",
    tags: ["Electron", "React", "Gemini API", "Google Fit", "Google APIs"],
    githubUrl: "https://github.com/20mohsin04/PulseHub",
    featured: true,
  },
  {
    title: "Hillingdon AI Chatbot",
    tagline: "Hackathon Winner · Built in a single day",
    icon: Trophy,
    gradient: "from-amber-500 to-orange-500",
    accentBg: "bg-amber-50",
    accentBorder: "border-amber-200",
    accentText: "text-amber-700",
    body: "I led the technical build of an AI-powered chatbot widget for the Hillingdon Council website. It helps residents find information and resolve queries using natural language. Our team won the Best SDG Alignment Award at the joint hackathon hosted by Hillingdon Council, Brunel, Microsoft, and ICS.AI.",
    tags: ["AI", "NLP", "Hackathon", "Best SDG Award"],
    githubUrl: "https://github.com/20mohsin04/hillingdon-chatbot",
    featured: false,
  },
  {
    title: "Bladewatcher",
    tagline: "Backend Lead · Second-year team project",
    icon: Database,
    gradient: "from-rose-500 to-pink-500",
    accentBg: "bg-rose-50",
    accentBorder: "border-rose-200",
    accentText: "text-rose-700",
    body: "I owned the backend for this team project. I retrieved live data from the Metropolitan Police API and designed the database schema to store and organise it. I also contributed to the frontend by rendering the data into interactive React graphs and charts.",
    tags: ["React", "REST API", "Database", "SQL"],
    githubUrl: "https://github.com/BrunelCS/cs2001-2024-25-group-14",
    featured: false,
  },
  {
    title: "Autonomous SwiftBot",
    tagline: "Light-seeking robot · Solo coursework",
    icon: Cpu,
    gradient: "from-cyan-500 to-blue-500",
    accentBg: "bg-cyan-50",
    accentBorder: "border-cyan-200",
    accentText: "text-cyan-700",
    body: "I programmed a Raspberry Pi SwiftBot in Java to autonomously seek the brightest light source using a sense, think, and act loop. I wrote a custom image-analysis routine entirely from scratch without any computer vision libraries. It features ultrasonic obstacle detection, status underlights, randomised search patterns, and async button input using a CountDownLatch.",
    tags: ["Java", "Raspberry Pi", "Computer Vision"],
    githubUrl: "https://github.com/20mohsin04/swiftbot",
    featured: false,
  },
];

const skillGroups = [
  {
    icon: Code2,
    label: "Languages",
    color: "from-violet-500 to-fuchsia-500",
    items: ["Java", "JavaScript (ES6+)", "HTML/CSS", "Python", "SQL"],
  },
  {
    icon: Layers,
    label: "Frameworks & Runtime",
    color: "from-cyan-500 to-blue-500",
    items: ["React", "Node.js", "Electron", "Tailwind CSS", "REST APIs"],
  },
  {
    icon: Wrench,
    label: "Tools & Platforms",
    color: "from-amber-500 to-orange-500",
    items: ["Git/GitHub", "Figma", "VS Code", "IntelliJ", "Raspberry Pi", "Linux"],
  },
  {
    icon: BrainCircuit,
    label: "AI & APIs",
    color: "from-rose-500 to-pink-500",
    items: ["Gemini API", "Google Calendar & Gmail APIs", "Prompt Engineering"],
  },
];

const experience = [
  {
    role: "Best SDG Award Winner · Hackathon",
    org: "Hillingdon Council × Brunel × Microsoft × ICS.AI",
    date: "Apr 2026",
    gradient: "from-amber-500 to-orange-500",
    icon: Trophy,
    points: [
      "I led the technical build of an AI-powered chatbot widget for the Hillingdon Council website to help residents resolve queries in natural language.",
      "Our team won the Best SDG Alignment Award across all competing teams.",
      "We delivered a working solution in a single day and presented it to industry and local government judges.",
    ],
  },
  {
    role: "Student Ambassador",
    org: "Brunel University London",
    date: "Sep 2024 - Present",
    gradient: "from-violet-500 to-fuchsia-500",
    icon: GraduationCap,
    points: [
      "I represent the university at open days and offer-holder events, delivering campus tours and supporting recruitment teams.",
      "I have built strong public speaking and interpersonal skills through regular engagement with diverse audiences.",
    ],
  },
];

const education = [
  {
    school: "Brunel University London",
    detail: "BSc Computer Science",
    date: "2024 - 2027",
    modules: "Software Development & Management, Algorithms & their Applications, Networks & Operating Systems, Logic & Computation, Usability Engineering",
  },
  {
    school: "Hatch End Sixth Form, Harrow",
    detail: "A-Levels: Economics (A), Business (B), Psychology (B), Sociology (C)",
    date: "2020 - 2022",
  },
  {
    school: "Hatch End High School, Harrow",
    detail: "9 GCSEs incl. Maths, English, Biology, Physics",
    date: "2015 - 2020",
  },
];

const marquee = [
  "Python",
  "Java",
  "React",
  "Node.js",
  "Electron",
  "TypeScript",
  "Gemini API",
  "SQL",
  "Git/GitHub",
  "Linux",
  "REST APIs",
  "Computer Vision",
];

/* ------------------------------------------------------------------ */
/*  Component                                                           */
/* ------------------------------------------------------------------ */
export function Home() {
  return (
    <div
      id="top"
      className="min-h-screen scroll-smooth bg-[#FAFAF9] font-sans text-neutral-900 antialiased"
    >
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden border-b-2 border-neutral-900">
        {/* Decorative blobs */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gradient-to-br from-violet-200 to-fuchsia-200 opacity-60 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-gradient-to-tr from-cyan-200 to-blue-200 opacity-60 blur-3xl" />
        <div className="absolute right-1/3 top-1/2 h-64 w-64 rounded-full bg-gradient-to-br from-amber-200 to-orange-200 opacity-40 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-neutral-900 bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-1.5 text-sm font-bold text-white shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            Available for Internships
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="max-w-4xl text-6xl font-black leading-[0.95] tracking-tighter sm:text-8xl lg:text-9xl"
          >
            Ahmed
            <br />
            <span className="relative">
              <span className="relative z-10">Mohsin.</span>
              <span className="absolute bottom-1 left-0 z-0 h-[0.35em] w-full bg-gradient-to-r from-violet-400 to-fuchsia-400 opacity-40 sm:bottom-2" />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-8 max-w-2xl text-xl font-medium leading-relaxed text-neutral-600 sm:text-2xl"
          >
            Computer Science student and software engineer at Brunel University.{" "}
            <span className="text-neutral-900 font-bold">
              I build intelligent, data-driven applications to solve real problems.
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl border-2 border-neutral-900 bg-neutral-900 px-6 py-3.5 text-base font-bold text-white shadow-[5px_5px_0_0_rgba(0,0,0,1)] transition-all hover:-translate-y-1 hover:shadow-[7px_7px_0_0_rgba(0,0,0,1)] hover:bg-gradient-to-r hover:from-violet-600 hover:to-fuchsia-500"
            >
              View Projects{" "}
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-neutral-900 bg-white px-6 py-3.5 text-base font-bold shadow-[5px_5px_0_0_rgba(0,0,0,1)] transition-all hover:-translate-y-1 hover:shadow-[7px_7px_0_0_rgba(0,0,0,1)] hover:bg-violet-50"
            >
              Get in Touch
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-bold text-neutral-500"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-violet-500" /> London, UK
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-violet-500" /> Brunel
              University London
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Trophy className="h-4 w-4 text-amber-500" /> Hackathon Award
              Winner
            </span>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex items-center gap-3"
          >
            <a
              href="https://github.com/20mohsin04"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-neutral-300 bg-white text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white hover:shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/ahmed-mohsin"
              target="_blank"
              rel="noreferrer"
              className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-neutral-300 bg-white text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white hover:shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:jonasmohsin@gmail.com"
              className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-neutral-300 bg-white text-neutral-600 transition-all hover:-translate-y-0.5 hover:border-violet-600 hover:bg-violet-600 hover:text-white hover:shadow-[3px_3px_0_0_rgba(0,0,0,1)]"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </motion.div>
        </div>

        {/* Marquee */}
        <div className="overflow-hidden border-t-2 border-neutral-900 bg-neutral-900 py-3">
          <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-8 pr-8">
            {[...marquee, ...marquee].map((m, i) => (
              <span
                key={i}
                className="text-lg font-black uppercase tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400"
              >
                {m}{" "}
                <span className="text-neutral-600 bg-clip-text bg-none text-neutral-500">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="about" className="border-b-2 border-neutral-900 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionLabel n="01" title="About" />
          <div className="grid gap-10 md:grid-cols-5">
            <motion.div {...fadeUp} className="md:col-span-3">
              <h2 className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Second-year CS student
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-500">
                  turning ideas into software.
                </span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-neutral-600">
                I am a second-year Computer Science student at Brunel University London,
                specialising in full-stack applications and AI-augmented tools.
                I focus on writing robust backend logic and shipping software that genuinely helps people.
                From offline-capable AI assistants to data pipelines for interactive dashboards,
                I care about the end product.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-neutral-600">
                When I am not coding, I represent Brunel as a Student
                Ambassador. I also train in Taekwondo and weightlifting,
                produce music, and I am currently learning German.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="grid gap-4 md:col-span-2">
              {[
                {
                  k: "Degree",
                  v: "BSc Computer Science",
                  icon: "🎓",
                },
                {
                  k: "University",
                  v: "Brunel, London (2024–2027)",
                  icon: "🏫",
                },
                {
                  k: "Focus",
                  v: "Full-stack · AI APIs · Backend",
                  icon: "⚡",
                },
                {
                  k: "Achievement",
                  v: "Hackathon Award Winner",
                  icon: "🏆",
                },
              ].map((s, i) => (
                <motion.div
                  key={s.k}
                  {...staggerChild(i)}
                  className="group rounded-2xl border-2 border-neutral-900 bg-white p-5 shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_rgba(0,0,0,1)]"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{s.icon}</span>
                    <span className="text-xs font-black uppercase tracking-widest text-neutral-400">
                      {s.k}
                    </span>
                  </div>
                  <div className="mt-1 text-lg font-bold">{s.v}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== PROJECTS ===== */}
      <section
        id="projects"
        className="border-b-2 border-neutral-900 bg-[#FAFAF9]"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionLabel n="02" title="Selected Projects" />

          {/* Featured project (Pulse Hub) */}
          {projects
            .filter((p) => p.featured)
            .map((p) => {
              const Icon = p.icon;
              return (
                <motion.article
                  {...fadeUp}
                  key={p.title}
                  className="group mb-8 overflow-hidden rounded-3xl border-2 border-neutral-900 bg-white shadow-[6px_6px_0_0_rgba(0,0,0,1)] transition-all hover:-translate-y-1 hover:shadow-[10px_10px_0_0_rgba(0,0,0,1)]"
                >
                  <div className="grid md:grid-cols-5">
                    {/* Left accent panel */}
                    <div
                      className={`relative flex flex-col justify-between gap-6 border-neutral-900 p-8 md:col-span-2 md:border-r-2 bg-gradient-to-br ${p.gradient}`}
                    >
                      <div>
                        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white/30 bg-white/20 backdrop-blur-sm">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                          ★ Featured Project
                        </span>
                      </div>
                      <div>
                        <h3 className="text-3xl font-black leading-tight text-white">
                          {p.title}
                        </h3>
                        <p className="mt-1 text-sm font-bold text-white/80">
                          {p.tagline}
                        </p>
                      </div>
                    </div>
                    {/* Right content */}
                    <div className="flex flex-col justify-between p-8 md:col-span-3">
                      <p className="text-lg leading-relaxed text-neutral-700">
                        {p.body}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className={`rounded-lg border-2 border-neutral-200 ${p.accentBg} px-3 py-1 text-sm font-bold ${p.accentText}`}
                          >
                            {t}
                          </span>
                        ))}
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-neutral-200 bg-white px-3 py-1 text-sm font-bold text-neutral-700 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                          >
                            <Github className="h-4 w-4" /> View Code
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}

          {/* Other projects grid */}
          <div className="grid gap-6 md:grid-cols-3">
            {projects
              .filter((p) => !p.featured)
              .map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.article
                    {...staggerChild(i)}
                    key={p.title}
                    className="group flex flex-col overflow-hidden rounded-2xl border-2 border-neutral-900 bg-white shadow-[5px_5px_0_0_rgba(0,0,0,1)] transition-all hover:-translate-y-1 hover:shadow-[8px_8px_0_0_rgba(0,0,0,1)]"
                  >
                    {/* Card header with gradient */}
                    <div
                      className={`flex items-center gap-4 border-b-2 border-neutral-900 bg-gradient-to-r ${p.gradient} p-5`}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-white/30 bg-white/20 backdrop-blur-sm">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-white">
                          {p.title}
                        </h3>
                        <p className="text-xs font-bold text-white/80">
                          {p.tagline}
                        </p>
                      </div>
                    </div>
                    {/* Card body */}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <p className="text-sm leading-relaxed text-neutral-600">
                        {p.body}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className={`rounded-md border ${p.accentBorder} ${p.accentBg} px-2.5 py-0.5 text-xs font-bold ${p.accentText}`}
                          >
                            {t}
                          </span>
                        ))}
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-2 py-0.5 text-xs font-bold text-neutral-700 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                          >
                            <Github className="h-3 w-3" /> View Code
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="border-b-2 border-neutral-900 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionLabel n="03" title="Tech Arsenal" />
          <div className="grid gap-6 sm:grid-cols-2">
            {skillGroups.map((g, i) => {
              const Icon = g.icon;
              return (
                <motion.div
                  {...staggerChild(i)}
                  key={g.label}
                  className="rounded-2xl border-2 border-neutral-900 bg-white p-6 shadow-[5px_5px_0_0_rgba(0,0,0,1)] transition-all hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_rgba(0,0,0,1)]"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${g.color} text-white`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-black">{g.label}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg border-2 border-neutral-200 bg-neutral-50 px-3 py-1 text-sm font-bold text-neutral-700 transition-all hover:border-neutral-900 hover:bg-neutral-900 hover:text-white cursor-default"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Concepts + Beyond code */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {/* Concepts */}
            <motion.div
              {...fadeUp}
              className="rounded-2xl border-2 border-neutral-900 bg-neutral-50 p-6 shadow-[5px_5px_0_0_rgba(0,0,0,1)]"
            >
              <h3 className="mb-3 text-sm font-black uppercase tracking-widest text-neutral-400">
                Concepts & Approaches
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Agile / Scrum",
                  "Sprint Planning",
                  "Jira",
                  "Algorithms & Data Structures",
                  "Collaborative Team Projects",
                  "Version Control",
                ].map((s) => (
                  <span
                    key={s}
                    className="rounded-lg border-2 border-neutral-200 bg-white px-3 py-1 text-sm font-bold text-neutral-700"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Beyond code */}
            <motion.div
              {...fadeUp}
              className="rounded-2xl border-2 border-neutral-900 bg-neutral-900 p-6 text-white shadow-[5px_5px_0_0_rgba(0,0,0,1)]"
            >
              <span className="mb-4 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
                <Sparkles className="h-4 w-4 text-violet-400" />
                Beyond Code
              </span>
              <ul className="mt-3 space-y-3">
                <li className="flex items-center gap-3 font-bold">
                  <Dumbbell className="h-5 w-5 text-violet-400 shrink-0" />
                  Taekwondo & weightlifting
                </li>
                <li className="flex items-center gap-3 font-bold">
                  <Music className="h-5 w-5 text-fuchsia-400 shrink-0" />
                  Producing music
                </li>
                <li className="flex items-center gap-3 font-bold">
                  <Globe2 className="h-5 w-5 text-cyan-400 shrink-0" />
                  Learning German
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE & EDUCATION ===== */}
      <section
        id="experience"
        className="border-b-2 border-neutral-900 bg-[#FAFAF9]"
      >
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionLabel n="04" title="Experience & Education" />

          <div className="grid gap-6">
            {experience.map((e, i) => {
              const Icon = e.icon;
              return (
                <motion.div
                  {...staggerChild(i)}
                  key={e.role}
                  className="grid gap-5 rounded-2xl border-2 border-neutral-900 bg-white p-7 shadow-[5px_5px_0_0_rgba(0,0,0,1)] md:grid-cols-4"
                >
                  <div className="md:col-span-1">
                    <div
                      className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${e.gradient} text-white`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="font-mono text-sm font-bold text-neutral-400">
                      {e.date}
                    </div>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="text-xl font-black">{e.role}</h3>
                    <p className="mb-3 font-bold text-neutral-500">{e.org}</p>
                    <ul className="space-y-2">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-neutral-700">
                          <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-violet-500" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Education */}
          <motion.div {...fadeUp} className="mt-10">
            <h3 className="mb-5 flex items-center gap-3 text-sm font-black uppercase tracking-widest text-neutral-400">
              <GraduationCap className="h-5 w-5" />
              Education
            </h3>
            <div className="grid gap-3">
              {education.map((ed, i) => (
                <motion.div
                  {...staggerChild(i)}
                  key={ed.school}
                  className="group flex flex-col justify-between gap-2 rounded-xl border-2 border-neutral-200 bg-white p-5 transition-all hover:border-neutral-900 hover:shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:-translate-y-0.5 sm:flex-row sm:items-start"
                >
                  <div>
                    <div className="font-black text-neutral-900">
                      {ed.school}
                    </div>
                    <div className="text-sm text-neutral-600">{ed.detail}</div>
                    {ed.modules && (
                      <p className="mt-1 text-xs text-neutral-400 leading-relaxed">
                        <span className="font-bold">Key Modules:</span>{" "}
                        {ed.modules}
                      </p>
                    )}
                  </div>
                  <div className="font-mono text-sm font-bold text-neutral-400 shrink-0">
                    {ed.date}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-fuchsia-500 to-amber-400" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMS41IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-60" />

        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <motion.div {...fadeUp}>
            <SectionLabel n="05" title="Get in Touch" dark />
            <h2 className="max-w-3xl text-5xl font-black leading-[0.95] tracking-tighter text-white sm:text-7xl">
              Let's build
              <br />
              something{" "}
              <span className="underline decoration-white/30 decoration-4 underline-offset-4">
                great.
              </span>
            </h2>
            <p className="mt-6 max-w-xl text-lg font-medium text-white/80">
              I am open to internships and collaborations. The fastest way to reach me
              is by email, or you can find me on the platforms below.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="mailto:jonasmohsin@gmail.com"
                className="group inline-flex items-center gap-2 rounded-xl border-2 border-white bg-white px-6 py-3.5 text-base font-bold text-neutral-900 shadow-[5px_5px_0_0_rgba(0,0,0,0.2)] transition-all hover:-translate-y-1 hover:shadow-[7px_7px_0_0_rgba(0,0,0,0.2)]"
              >
                <Mail className="h-5 w-5" /> jonasmohsin@gmail.com
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://github.com/20mohsin04"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-6 py-3.5 text-base font-bold text-white backdrop-blur-sm shadow-[5px_5px_0_0_rgba(0,0,0,0.2)] transition-all hover:-translate-y-1 hover:bg-white/20 hover:shadow-[7px_7px_0_0_rgba(0,0,0,0.2)]"
              >
                <Github className="h-5 w-5" /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/ahmed-mohsin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-6 py-3.5 text-base font-bold text-white backdrop-blur-sm shadow-[5px_5px_0_0_rgba(0,0,0,0.2)] transition-all hover:-translate-y-1 hover:bg-white/20 hover:shadow-[7px_7px_0_0_rgba(0,0,0,0.2)]"
              >
                <Linkedin className="h-5 w-5" /> LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t-2 border-neutral-900 bg-neutral-900 py-8 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm font-bold sm:flex-row sm:px-8">
          <span className="inline-flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xs font-black text-white">
              AM
            </span>
            Ahmed Mohsin
          </span>
          <span className="text-neutral-400">
            Hand-built · London
          </span>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/20mohsin04"
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 transition-colors hover:text-white"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com/in/ahmed-mohsin"
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 transition-colors hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:jonasmohsin@gmail.com"
              className="text-neutral-400 transition-colors hover:text-white"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section label helper                                                */
/* ------------------------------------------------------------------ */
function SectionLabel({
  n,
  title,
  dark = false,
}: {
  n: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-black ${
          dark
            ? "bg-white/20 text-white border-2 border-white/30 backdrop-blur-sm"
            : "bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white border-2 border-neutral-900"
        }`}
      >
        {n}
      </span>
      <h2
        className={`text-sm font-black uppercase tracking-[0.25em] ${
          dark ? "text-white/60" : "text-neutral-400"
        }`}
      >
        {title}
      </h2>
      <div
        className={`h-0.5 flex-1 ${dark ? "bg-white/20" : "bg-neutral-200"}`}
      />
    </div>
  );
}
