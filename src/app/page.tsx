
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import ElectricBorder from "../components/ElectricBorder";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const filters = ["All", "Frontend", "Backend", "Fullstack", "Tools"] as const;
type Filter = (typeof filters)[number];

const levelNames = ["Beginner", "Intermediate", "Advanced"];

type Skill = {
  name: string;
  icon: string;
  category: Exclude<Filter, "All">;
  kind: string;
  level: 1 | 2 | 3;
};

const skills: Skill[] = [
  { name: "HTML & CSS", icon: "</>", category: "Frontend", kind: "Markup & styling", level: 3 },
  { name: "JavaScript", icon: "JS", category: "Frontend", kind: "Programming language", level: 2 },
  { name: "Tailwind CSS", icon: "TW", category: "Frontend", kind: "Framework", level: 2 },
  { name: "Next.js", icon: "N", category: "Fullstack", kind: "Framework", level: 1 },
  { name: "Java", icon: "Jv", category: "Backend", kind: "Programming language", level: 2 },
  { name: "Figma", icon: "Fg", category: "Tools", kind: "Design", level: 3 },
  { name: "Miro", icon: "Mi", category: "Tools", kind: "Whiteboard", level: 2 },
  { name: "Git & GitHub", icon: "Git", category: "Tools", kind: "Version control", level: 2 },
];

type Project = {
  title: string;
  description: string;
  features: string[];
  category: string;
  status: string;
  url: string;
  href: string;
  image: string;
};

const projects: Project[] = [
  {
    title: "Project one",
    description: "A short description of this project goes here.",
    features: ["Feature one", "Feature two", "Feature three"],
    category: "",
    status: "In progress",
    url: "project-one.app",
    href: "",
    image: "",
  },
  {
    title: "Project two",
    description: "A short description of this project goes here.",
    features: ["Feature one", "Feature two", "Feature three"],
    category: "",
    status: "In progress",
    url: "project-two.app",
    href: "",
    image: "",
  },
  {
    title: "Project three",
    description: "A short description of this project goes here.",
    features: ["Feature one", "Feature two", "Feature three"],
    category: "",
    status: "In progress",
    url: "project-three.app",
    href: "",
    image: "",
  },
  {
    title: "Project four",
    description: "A short description of this project goes here.",
    features: ["Feature one", "Feature two", "Feature three"],
    category: "",
    status: "In progress",
    url: "project-four.app",
    href: "",
    image: "",
  },
];

const projectFilters = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean))),
];

const phrases = [
  "Designing in Figma.",
  "Building with Next.js.",
  "Shipping clean interfaces.",
];

const contacts = [
  {
    label: "Facebook",
    text: "facebook.com/jam.jam.736533",
    href: "https://www.facebook.com/jam.jam.736533",
    icon: "facebook",
  },
  {
    label: "LinkedIn",
    text: "linkedin.com/in/yourname",
    href: "https://linkedin.com/in/yourname",
    icon: "linkedin",
  },
  {
    label: "Email",
    text: "jammarcusondong@gmail.com",
    href: "mailto:jammarcusondong@gmail.com",
    icon: "email",
  },
  {
    label: "GitHub",
    text: "github.com/JamJam-418",
    href: "https://github.com/JamJam-418",
    icon: "github",
  },
];

const iconPaths: Record<string, string> = {
  facebook:
    "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  github:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.305 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.235 1.91 1.235 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
};

const themeChangeEvent = "theme-change";
const themeStorageKey = "portfolio-theme";
const BIG_FOG = 560;
const CORE_FOG = 240;

function subscribeToTheme(listener: () => void) {
  window.addEventListener(themeChangeEvent, listener);
  return () => window.removeEventListener(themeChangeEvent, listener);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return true;
}

function FogCursor() {
  const bigRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const big = bigRef.current;
    const core = coreRef.current;
    if (!big || !core) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let bigX = targetX;
    let bigY = targetY;
    let coreX = targetX;
    let coreY = targetY;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const tick = () => {
      bigX += (targetX - bigX) * 0.06;
      bigY += (targetY - bigY) * 0.06;
      coreX += (targetX - coreX) * 0.14;
      coreY += (targetY - coreY) * 0.14;
      big.style.transform = `translate3d(${bigX - BIG_FOG / 2}px, ${bigY - BIG_FOG / 2}px, 0)`;
      core.style.transform = `translate3d(${coreX - CORE_FOG / 2}px, ${coreY - CORE_FOG / 2}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove);
    tick();

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div
        ref={bigRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-0 rounded-full will-change-transform"
        style={{
          width: BIG_FOG,
          height: BIG_FOG,
          background:
            "radial-gradient(circle, var(--fog-big-a) 0%, var(--fog-big-b) 40%, transparent 70%)",
        }}
      />
      <div
        ref={coreRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-0 rounded-full will-change-transform"
        style={{
          width: CORE_FOG,
          height: CORE_FOG,
          background:
            "radial-gradient(circle, var(--fog-core-a) 0%, var(--fog-core-b) 45%, transparent 70%)",
        }}
      />
    </>
  );
}

function SharkLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g fill="#ffffff" stroke="#0b2f8a" strokeWidth="3" strokeLinejoin="round">
        <polygon points="100,6 92,70 108,70" />
        <polygon points="50,118 2,172 64,148" />
        <polygon points="150,118 198,172 136,148" />
        <polygon points="100,66 140,92 156,124 130,166 100,178 70,166 44,124 60,92" />
      </g>
      <polygon points="68,100 88,104 70,110" fill="#000000" />
      <polygon points="132,100 112,104 130,110" fill="#000000" />
      <text x="100" y="143" textAnchor="middle" fontFamily="Arial" fontWeight="900" fontSize="34" fill="#0b2f8a">
        JM
      </text>
      <polygon points="76,154 124,154 118,167 112,158 106,168 100,158 94,168 88,158 82,167" fill="#000000" />
    </svg>
  );
}

function Loader() {
  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="dark portfolio-loader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white"
    >
      <SharkLogo className="h-44 w-44 drop-shadow-[0_0_12px_rgba(11,47,138,0.5)]" />
      <h1 className="mt-8 text-3xl font-extrabold tracking-[0.3em]">
        JAM<span className="text-lightblue">.</span>DEV
      </h1>
      <p className="mt-2 font-mono text-xs uppercase tracking-[0.25em] text-white/60">
        Jam Marcus Ondong • Design • Code
      </p>
      <div className="mt-8 w-80 max-w-[80vw]">
        <div className="h-1 w-full overflow-hidden rounded bg-white/15">
          <div className="portfolio-loader-progress h-full rounded bg-lightblue" />
        </div>
        <p className="mt-2 text-center font-mono text-xs uppercase tracking-widest text-white/60">
          Preparing showcase
        </p>
      </div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const dark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    const isDark = localStorage.getItem(themeStorageKey) !== "light";
    document.documentElement.classList.toggle("dark", isDark);
    window.dispatchEvent(new Event(themeChangeEvent));
  }, []);

  const toggleTheme = () => {
    const next = !dark;

    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem(themeStorageKey, next ? "dark" : "light");
    window.dispatchEvent(new Event(themeChangeEvent));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur dark:border-white/15 dark:bg-black/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#home" aria-label="Home" className="block">
          <SharkLogo className="h-11 w-11 dark:drop-shadow-[0_0_6px_rgba(11,47,138,0.5)]" />
        </a>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium transition hover:text-darkblue dark:hover:text-lightblue"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <ElectricBorder
            color="#0b2f8a"
            hoverOnly
            borderRadius={999}
            className="h-10 w-10"
          >
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20 transition hover:border-darkblue dark:border-white/25 dark:hover:border-lightblue"
            >
              {dark ? "☀" : "☾"}
            </button>
          </ElectricBorder>

          <ElectricBorder
            color="#0b2f8a"
            hoverOnly
            borderRadius={0}
            className="hidden md:block"
          >
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hidden border border-black px-4 py-2 text-sm font-semibold transition hover:border-darkblue hover:bg-darkblue hover:text-white md:inline-block dark:border-white dark:hover:border-lightblue dark:hover:bg-lightblue dark:hover:text-black"
            >
              View Resume ↗
            </a>
          </ElectricBorder>

          <ElectricBorder
            color="#0b2f8a"
            hoverOnly
            borderRadius={6}
            className="md:hidden"
          >
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="rounded-md border border-black/20 px-3 py-1.5 text-sm font-medium md:hidden dark:border-white/25"
            >
              {open ? "Close" : "Menu"}
            </button>
          </ElectricBorder>
        </div>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-black/10 px-6 pb-4 md:hidden dark:border-white/15">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-sm font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="block py-2 text-sm font-semibold text-darkblue dark:text-lightblue"
            >
              View Resume ↗
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}

function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index];
    const delay = deleting ? 40 : text === current ? 1400 : 80;

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
        return;
      }

      if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % phrases.length);
        return;
      }

      setText(current.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <span>
      {text}
      <span className="ml-1 inline-block h-[1em] w-[3px] translate-y-[0.15em] animate-pulse bg-current" />
    </span>
  );
}

function Marquee() {
  const row = [...skills, ...skills];
  const track = [...row, ...row];

  return (
    <div
      className="portfolio-marquee mt-4 overflow-hidden py-12"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <div className="portfolio-marquee-track flex w-max">
        {track.map((skill, i) => (
          <ElectricBorder
            key={`${skill.name}-${i}`}
            color="#0b2f8a"
            hoverOnly
            borderRadius={12}
            className="marquee-electric-border mr-6"
          >
            <div className="marquee-card flex w-56 shrink-0 items-center gap-4 rounded-xl border border-black/10 bg-white/80 px-5 py-4 shadow-md dark:border-white/15 dark:bg-white/5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-darkblue/10 text-sm font-black text-darkblue dark:bg-darkblue dark:text-white">
                {skill.icon}
              </span>
              <span className="font-semibold">{skill.name}</span>
            </div>
          </ElectricBorder>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24 pt-8">
      <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-mono text-sm font-bold uppercase tracking-[0.4em] text-darkblue dark:text-white/80">
            Welcome
          </p>

          <h2 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-6xl">
            I&apos;m{" "}
            <span className="text-darkblue dark:text-white dark:[text-shadow:0_0_28px_#0b2f8a]">
              Jam Marcus.
            </span>
          </h2>

          <p className="mt-6 flex items-center gap-3 text-2xl font-bold text-darkblue sm:text-3xl dark:text-white">
            <span className="font-mono">{"</>"}</span>
            <Typewriter />
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-black/65 dark:text-white/70">
            A designer and developer who turns ideas into clean, responsive
            interfaces. I&apos;m a BSIT student in Davao who designs in Figma
            and builds with HTML, CSS, and Next.js.
          </p>
        </div>

        <div className="flex justify-center md:justify-end">
          <ElectricBorder color="#0b2f8a" hoverOnly borderRadius={999}>
            <div className="relative aspect-square w-64 overflow-hidden rounded-full border-4 border-darkblue bg-black/5 shadow-2xl shadow-darkblue/40 sm:w-80 dark:bg-white/5 dark:shadow-darkblue">
              <Image
                src="/jam-marcus-ondong.png"
                alt="Portrait of Jam Marcus Ondong"
                fill
                sizes="(max-width: 640px) 256px, 320px"
                className="object-contain object-bottom"
              />
            </div>
          </ElectricBorder>
        </div>
      </div>

      <Marquee />
    </section>
  );
}

function Skills() {
  const [active, setActive] = useState<Filter>("All");

  const visible = skills.filter(
    (skill) => active === "All" || skill.category === active
  );

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <div className="flex items-center gap-6">
        <span className="h-px flex-1 bg-darkblue/50 dark:bg-white/30" />
        <h2 className="text-3xl font-bold text-darkblue sm:text-4xl dark:text-white">
          My Skills
        </h2>
        <span className="h-px flex-1 bg-darkblue/50 dark:bg-white/30" />
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <ElectricBorder
            key={filter}
            color="#0b2f8a"
            hoverOnly
            borderRadius={999}
          >
            <button
              onClick={() => setActive(filter)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                active === filter
                  ? "border-darkblue bg-darkblue text-white"
                  : "border-darkblue text-darkblue hover:bg-darkblue/10 dark:border-white/40 dark:text-white dark:hover:bg-white/10"
              }`}
            >
              {filter}
            </button>
          </ElectricBorder>
        ))}
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
        {visible.map((skill) => (
          <ElectricBorder
            key={skill.name}
            color="#0b2f8a"
            hoverOnly
            borderRadius={16}
          >
            <article className="rounded-2xl border-t-4 border-darkblue bg-white/70 p-6 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-darkblue/30 dark:bg-white/5 dark:hover:shadow-darkblue/60">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-darkblue/10 text-base font-black text-darkblue dark:bg-darkblue dark:text-white">
                  {skill.icon}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-darkblue dark:text-white">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-black/60 dark:text-white/60">
                    {skill.category} • {skill.kind}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="text-black/60 dark:text-white/60">
                  Proficiency
                </span>
                <span className="font-semibold text-darkblue dark:text-white">
                  {levelNames[skill.level - 1]}
                </span>
              </div>

              <div className="mt-2 flex gap-2">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={`h-1.5 flex-1 rounded-full ${
                      n <= skill.level
                        ? "bg-darkblue dark:bg-white"
                        : "bg-black/10 dark:bg-white/15"
                    }`}
                  />
                ))}
              </div>
            </article>
          </ElectricBorder>
        ))}
      </div>
    </section>
  );
}

function Work() {
  const [active, setActive] = useState("All");

  const visible = projects.filter(
    (project) => active === "All" || project.category === active
  );

  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <div className="flex items-center gap-6">
        <span className="h-px flex-1 bg-darkblue/50 dark:bg-white/30" />
        <h2 className="text-3xl font-bold text-darkblue sm:text-4xl dark:text-white">
          My Works
        </h2>
        <span className="h-px flex-1 bg-darkblue/50 dark:bg-white/30" />
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center text-lg text-black/65 dark:text-white/70">
        Projects I&apos;m building to explore ideas and sharpen my skills.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {projectFilters.map((filter) => (
          <ElectricBorder
            key={filter}
            color="#0b2f8a"
            hoverOnly
            borderRadius={999}
          >
            <button
              onClick={() => setActive(filter)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                active === filter
                  ? "border-darkblue bg-darkblue text-white"
                  : "border-darkblue text-darkblue hover:bg-darkblue/10 dark:border-white/40 dark:text-white dark:hover:bg-white/10"
              }`}
            >
              {filter}
            </button>
          </ElectricBorder>
        ))}
      </div>

      <div className="mx-auto mt-12 flex max-w-5xl flex-col gap-10">
        {visible.map((project) => {
          const number = String(projects.indexOf(project) + 1).padStart(2, "0");

          return (
            <ElectricBorder
              key={number}
              color="#0b2f8a"
              hoverOnly
              speed={1}
              chaos={0.5}
              spread={0.6}
              strands={3}
              thickness={1.5}
              borderRadius={24}
            >
              <article
                className="grid overflow-hidden rounded-3xl border-t-4 border-darkblue bg-white/70 shadow-md ring-1 ring-black/10 backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-darkblue/30 md:grid-cols-[1.25fr_1fr] dark:bg-white/5 dark:ring-white/15 dark:hover:shadow-darkblue/60"
              >
              <div className="flex items-center p-6 md:p-10">
                <ElectricBorder
                  color="#0b2f8a"
                  hoverOnly
                  borderRadius={12}
                  className="w-full"
                >
                  <div className="w-full rounded-xl border border-black/10 bg-white/60 shadow-sm dark:border-white/15 dark:bg-black/40">
                    <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3 dark:border-white/15">
                      <span className="flex gap-1.5">
                        <span className="h-3 w-3 rounded-full bg-darkblue" />
                        <span className="h-3 w-3 rounded-full bg-black/40 dark:bg-white/50" />
                        <span className="h-3 w-3 rounded-full bg-black/20 dark:bg-white/25" />
                      </span>

                      <span className="rounded-md bg-black/5 px-3 py-1 text-xs text-black/60 dark:bg-white/10 dark:text-white/60">
                        {project.url}
                      </span>
                      </div>

                    <div
                      className="aspect-[16/10] bg-black/5 bg-cover bg-top dark:bg-white/5"
                      style={
                        project.image
                          ? { backgroundImage: `url(${project.image})` }
                          : undefined
                      }
                    >
                      {!project.image && (
                        <div className="flex h-full items-center justify-center text-sm font-medium text-black/40 dark:text-white/40">
                          Screenshot here
                        </div>
                      )}
                    </div>
                  </div>
                </ElectricBorder>
              </div>

              <div className="flex flex-col border-black/10 p-6 md:border-l md:p-10 dark:border-white/15">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-black/50 dark:text-white/50">
                    {number}
                  </span>
                  <span className="rounded-md bg-darkblue/10 px-3 py-1 text-xs font-semibold text-darkblue dark:bg-darkblue dark:text-white">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-5 text-3xl font-bold text-darkblue dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-3 text-black/65 dark:text-white/70">
                  {project.description}
                </p>

                <ul className="mt-5 space-y-2 text-black/65 dark:text-white/70">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-darkblue dark:bg-white" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {project.category && (
                  <span className="mt-6 w-fit rounded-full bg-black/5 px-4 py-1.5 text-sm dark:bg-white/10">
                    {project.category}
                  </span>
                )}

                <div className="mt-auto pt-8">
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block rounded-full bg-darkblue px-6 py-3 text-sm font-semibold text-white transition hover:bg-black dark:hover:bg-white dark:hover:text-black"
                    >
                      Open app ↗
                    </a>
                  ) : (
                    <ElectricBorder
                      color="#0b2f8a"
                      hoverOnly
                      borderRadius={999}
                      className="w-fit"
                    >
                      <span className="inline-block cursor-not-allowed rounded-full border border-black/20 px-6 py-3 text-sm font-semibold text-black/40 dark:border-white/20 dark:text-white/40">
                        Coming soon
                      </span>
                    </ElectricBorder>
                  )}
                </div>
              </div>
              </article>
            </ElectricBorder>
          );
        })}
      </div>
    </section>
  );
}

function ContactIcon({ name }: { name: string }) {
  if (name === "email") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
        aria-hidden
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden>
      <path d={iconPaths[name]} />
    </svg>
  );
}

function Contact() {
  return (
    <section id="contact" className="flex min-h-[calc(100vh-80px)] scroll-mt-20 flex-col">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20">
        <div className="flex items-center gap-6">
          <span className="h-px flex-1 bg-darkblue/50 dark:bg-white/30" />
          <h2 className="text-3xl font-bold text-darkblue sm:text-4xl dark:text-white">
            Contact me
          </h2>
          <span className="h-px flex-1 bg-darkblue/50 dark:bg-white/30" />
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center text-lg text-black/65 dark:text-white/70">
          Open for opportunities and collaborations. Feel free to reach out
          through any of these.
        </p>

        <div className="mx-auto mt-12 grid w-full max-w-4xl gap-6 sm:grid-cols-2">
          {contacts.map((contact) => (
            <ElectricBorder
              key={contact.label}
              color="#0b2f8a"
              hoverOnly
              borderRadius={16}
            >
              <a
                href={contact.href}
                target={contact.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border-t-4 border-darkblue bg-white/70 p-6 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-darkblue/30 dark:bg-white/5 dark:hover:shadow-darkblue/60"
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-darkblue text-white">
                  <ContactIcon name={contact.icon} />
                </span>

                <span className="min-w-0">
                  <span className="block text-lg font-bold text-darkblue dark:text-white">
                    {contact.label}
                  </span>
                  <span className="block truncate text-sm text-black/60 dark:text-white/60">
                    {contact.text}
                  </span>
                </span>
              </a>
            </ElectricBorder>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 pb-8">
        <div className="border-t border-black/10 pt-8 text-center font-semibold dark:border-white/15">
          Jam Marcus Ondong 2026 ©
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Loader />
      <FogCursor />

      <div className="relative z-10 min-h-screen">
        <Navbar />

        <main>
          <section
            id="home"
            className="mx-auto grid min-h-[calc(100vh-65px)] max-w-6xl items-center gap-12 px-6 py-12 md:grid-cols-2"
          >
            <div className="flex justify-center md:justify-start">
              <ElectricBorder
                color="#0b2f8a"
                hoverOnly
                borderRadius={8}
                className="w-full max-w-sm"
              >
                <div className="relative flex aspect-[4/5] w-full max-w-sm items-end justify-center overflow-hidden border-2 border-darkblue/20 bg-black/5 backdrop-blur-sm dark:border-white/30 dark:bg-white/5">
                  <Image
                    src="/jam-marcus-ondong.png"
                    alt="Portrait of Jam Marcus Ondong"
                    fill
                    sizes="(max-width: 640px) 100vw, 384px"
                    className="object-contain object-bottom"
                    preload
                  />
                </div>
              </ElectricBorder>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em]">
                BSIT Student &middot; Designer &amp; Developer
              </p>

              <h1 className="mt-4 text-6xl font-extrabold leading-[0.9] tracking-tighter sm:text-7xl lg:text-8xl">
                Jam Marcus
                <br />
                Ondong
                <span className="text-darkblue dark:text-lightblue">.</span>
              </h1>

              <p className="mt-6 max-w-lg text-lg text-black/65 dark:text-white/70">
                I design in Figma and build clean, responsive interfaces with
                HTML, CSS, and Next.js.
              </p>

              <p className="mt-6 flex items-center gap-2 text-sm text-black/65 dark:text-white/70">
                <span className="h-2.5 w-2.5 rounded-full bg-darkblue dark:bg-lightblue" />
                Open to internships, freelance work, and project collaborations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex h-14 items-center bg-darkblue px-6 text-sm font-semibold text-white transition hover:bg-black dark:bg-lightblue dark:text-white dark:hover:bg-white dark:hover:text-black"
                >
                  View my best work &darr;
                </a>

                <ElectricBorder
                  color="#0b2f8a"
                  hoverOnly
                  borderRadius={0}
                  className="inline-flex"
                >
                  <a
                    href="/resume.pdf"
                    download
                    className="inline-flex h-14 items-center border border-black px-6 text-sm font-semibold transition hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
                  >
                    Download résumé
                  </a>
                </ElectricBorder>
              </div>

              <div className="mt-8 flex gap-6 text-sm font-medium">
                <a
                  href="https://github.com/JamJam-418"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-darkblue dark:hover:text-lightblue"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://linkedin.com/in/yourname"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-darkblue dark:hover:text-lightblue"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </section>

          <About />
          <Skills />
          <Work />
          <Contact />
        </main>
      </div>
    </>
  );
}
