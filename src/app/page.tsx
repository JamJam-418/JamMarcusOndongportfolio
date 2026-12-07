"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import ElectricBorder from "../components/ElectricBorder";
import BrandLogo from "../BrandLogos";
import type { LogoName } from "../BrandLogos";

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
  logos: LogoName[];
  category: Exclude<Filter, "All">;
  kind: string;
  level: 1 | 2 | 3;
};

// EDIT HERE: level 1 = Beginner, 2 = Intermediate, 3 = Advanced
const skills: Skill[] = [
  { name: "HTML & CSS", logos: ["html5", "css3"], category: "Frontend", kind: "Markup & styling", level: 3 },
  { name: "JavaScript", logos: ["javascript"], category: "Frontend", kind: "Programming language", level: 2 },
  { name: "Tailwind CSS", logos: ["tailwindcss"], category: "Frontend", kind: "Framework", level: 2 },
  { name: "Next.js", logos: ["nextjs"], category: "Fullstack", kind: "Framework", level: 1 },
  { name: "Java", logos: ["java"], category: "Backend", kind: "Programming language", level: 2 },
  { name: "Figma", logos: ["figma"], category: "Tools", kind: "Design", level: 3 },
  { name: "Miro", logos: ["miro"], category: "Tools", kind: "Whiteboard", level: 2 },
  { name: "Git & GitHub", logos: ["git", "github"], category: "Tools", kind: "Version control", level: 2 },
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
    title: "Hiraema",
    description:
      "A prototype storefront for a crochet customization company, showcasing handmade products, bundles, and custom ordering.",
    features: ["Custom crochet products", "Curated bundles", "Product collections"],
    category: "Frontend",
    status: "Prototype",
    url: "hiraema.vercel.app",
    href: "https://hiraema.vercel.app/",
    image: "/hiraema-project.png",
  },
  {
    title: "A Little Letter for You",
    description:
      "A personal interactive letter and date invitation for my girlfriend, with links to confirm by email and view the location in Google Maps.",
    features: ["Interactive letter", "Email invitation confirmation", "Google Maps location"],
    category: "Frontend",
    status: "Live",
    url: "letterformheyloveko.vercel.app",
    href: "https://letterformheyloveko.vercel.app/",
    image: "/letter-project.png",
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

const contacts: {
  label: string;
  text: string;
  href: string;
  icon: LogoName;
}[] = [
  {
    label: "Facebook",
    text: "facebook.com/jam.jam.736533",
    href: "https://www.facebook.com/jam.jam.736533",
    icon: "facebook",
  },
  {
    label: "LinkedIn",
    text: "linkedin.com/in/jam-marcus-ondong-6683872b5",
    href: "https://www.linkedin.com/in/jam-marcus-ondong-6683872b5/",
    icon: "linkedin",
  },
  {
    label: "Email",
    text: "jammarcusondong@gmail.com",
    href: "mailto:jammarcusondong@gmail.com",
    icon: "gmail",
  },
  {
    label: "GitHub",
    text: "github.com/JamJam-418",
    href: "https://github.com/JamJam-418",
    icon: "github",
  },
];

const themeChangeEvent = "theme-change";
const themeStorageKey = "portfolio-theme";
const BIG_FOG = 560;
const CORE_FOG = 240;

// GitHub contribution graph
const GITHUB_USERNAME = "JamJam-418";
const CELL = 12; // size of one day square in px
const GAP = 3; // space between squares in px
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// level 0 (no contributions) to level 4 (most), light mode and dark mode
const levelClasses = [
  "bg-black/10 dark:bg-white/10",
  "bg-darkblue/25 dark:bg-darkblue/60",
  "bg-darkblue/50 dark:bg-darkblue",
  "bg-darkblue/75 dark:bg-white/50",
  "bg-darkblue dark:bg-white",
];

type ContributionDay = { date: string; count: number; level: number };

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

function monthOf(day: ContributionDay) {
  return new Date(`${day.date}T00:00:00Z`).getUTCMonth();
}

function buildWeeks(days: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = [];
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();

  for (let i = 0; i < offset; i++) week.push(null);

  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  if (week.length) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  return weeks;
}

function buildMonthLabels(weeks: (ContributionDay | null)[][]) {
  const months = weeks.map((week) => {
    const first = week.find(Boolean);
    return first ? monthOf(first) : -1;
  });

  return months.map((month, i) => {
    if (month === -1) return "";
    if (i === 0) return months[1] === month ? MONTHS[month] : "";
    return months[i - 1] !== month ? MONTHS[month] : "";
  });
}

function ContributionGraph() {
  const [days, setDays] = useState<ContributionDay[] | null>(null);
  const [failed, setFailed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error("Request failed");

        const data = await response.json();
        if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
          throw new Error("No data");
        }

        setDays(data.contributions);
        setFailed(false);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    };

    load();
    const timer = setInterval(load, 10 * 60 * 1000); // refresh every 10 minutes

    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);

  // on small screens, show the most recent weeks first
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [days]);

  const weeks = days ? buildWeeks(days) : [];
  const labels = buildMonthLabels(weeks);
  const total = days ? days.reduce((sum, day) => sum + day.count, 0) : 0;

  return (
    <ElectricBorder color="#0b2f8a" hoverOnly borderRadius={0}>
      <div className="bg-white/70 p-4 backdrop-blur-sm sm:p-5 dark:bg-white/5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p className="font-semibold text-darkblue dark:text-white">
            {days
              ? `${total.toLocaleString()} contributions in the last year`
              : "GitHub contributions"}
          </p>

          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 underline-offset-4 hover:underline"
          >
            <span className="brand-logo-holder flex h-6 w-6 items-center justify-center bg-white">
              <BrandLogo name="github" className="h-4 w-4" />
            </span>
            @{GITHUB_USERNAME} ↗
          </a>
        </div>

        <div ref={scrollRef} className="mt-4 overflow-x-auto pb-2">
          {days ? (
            <div className="flex w-max gap-2">
              <div
                className="grid text-[10px] leading-none text-black/60 dark:text-white/60"
                style={{
                  gridTemplateRows: `repeat(7, ${CELL}px)`,
                  rowGap: GAP,
                  marginTop: 18,
                }}
              >
                {["", "Mon", "", "Wed", "", "Fri", ""].map((label, i) => (
                  <span key={i} className="flex items-center">
                    {label}
                  </span>
                ))}
              </div>

              <div>
                <div
                  className="grid h-[10px] text-[10px] leading-none text-black/60 dark:text-white/60"
                  style={{
                    gridTemplateColumns: `repeat(${weeks.length}, ${CELL}px)`,
                    columnGap: GAP,
                  }}
                >
                  {labels.map((label, i) => (
                    <span key={i} className="whitespace-nowrap">
                      {label}
                    </span>
                  ))}
                </div>

                <div
                  className="mt-2 grid grid-flow-col"
                  style={{
                    gridTemplateRows: `repeat(7, ${CELL}px)`,
                    gridAutoColumns: `${CELL}px`,
                    gap: GAP,
                  }}
                >
                  {weeks.flat().map((day, i) =>
                    day ? (
                      <div
                        key={day.date}
                        title={`${day.count} contributions on ${day.date}`}
                        className={levelClasses[day.level] ?? levelClasses[0]}
                      />
                    ) : (
                      <div key={`empty-${i}`} />
                    )
                  )}
                </div>
              </div>
            </div>
          ) : failed ? (
            <p className="py-8 text-center text-sm text-black/60 dark:text-white/60">
              Couldn&apos;t load the contribution graph right now. You can see it
              on{" "}
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                GitHub
              </a>
              .
            </p>
          ) : (
            <div className="h-[130px] animate-pulse bg-black/5 dark:bg-white/5" />
          )}
        </div>

        <div className="mt-3 flex items-center justify-end gap-2 text-[11px] text-black/60 dark:text-white/60">
          <span>Less</span>
          {levelClasses.map((className, i) => (
            <span key={i} className={`h-3 w-3 ${className}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </ElectricBorder>
  );
}

function SkillLogos({
  logos,
  size = "md",
}: {
  logos: LogoName[];
  size?: "sm" | "md";
}) {
  return (
    <span
      className={`brand-logo-holder flex shrink-0 items-center justify-center gap-1.5 border border-black/10 bg-white px-2 dark:border-transparent ${
        size === "md" ? "h-14 min-w-14" : "h-12 min-w-12"
      }`}
    >
      {logos.map((name) => (
        <BrandLogo
          key={name}
          name={name}
          className={size === "md" ? "h-8 w-8" : "h-6 w-6"}
        />
      ))}
    </span>
  );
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

function WaterRippleCursor() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    let pendingEvent: PointerEvent | null = null;
    let lastRippleTime = Number.NEGATIVE_INFINITY;
    let lastX = 0;
    let lastY = 0;
    let hasLastPosition = false;
    const activeRipples = new Set<HTMLSpanElement>();
    const cleanupTimers = new Set<number>();

    const addRipple = (x: number, y: number, kind: "trail" | "splash") => {
      const ripple = document.createElement("span");
      ripple.className = `water-ripple water-ripple--${kind}`;
      const offset = kind === "splash" ? 52 : 32;
      ripple.style.left = `${x - offset}px`;
      ripple.style.top = `${y - offset}px`;
      layer.appendChild(ripple);
      activeRipples.add(ripple);

      let timeoutId: number | null = null;
      const removeRipple = () => {
        if (timeoutId !== null) {
          window.clearTimeout(timeoutId);
          cleanupTimers.delete(timeoutId);
          timeoutId = null;
        }
        activeRipples.delete(ripple);
        ripple.remove();
      };

      ripple.addEventListener("animationend", removeRipple, { once: true });
      ripple.addEventListener("animationcancel", removeRipple, { once: true });
      timeoutId = window.setTimeout(
        removeRipple,
        kind === "splash" ? 1600 : 1400
      );
      cleanupTimers.add(timeoutId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      pendingEvent = event;
      if (frame) return;

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const pointer = pendingEvent;
        pendingEvent = null;
        if (!pointer) return;

        const now = performance.now();
        const movedEnough =
          !hasLastPosition || Math.hypot(pointer.clientX - lastX, pointer.clientY - lastY) >= 24;
        if (now - lastRippleTime < 90 || !movedEnough) return;

        addRipple(pointer.clientX, pointer.clientY, "trail");
        lastRippleTime = now;
        lastX = pointer.clientX;
        lastY = pointer.clientY;
        hasLastPosition = true;
      });
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        (event.pointerType !== "mouse" && event.pointerType !== "pen") ||
        event.button !== 0
      ) {
        return;
      }

      addRipple(event.clientX, event.clientY, "splash");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      if (frame) window.cancelAnimationFrame(frame);
      cleanupTimers.forEach((timer) => window.clearTimeout(timer));
      cleanupTimers.clear();
      activeRipples.forEach((ripple) => ripple.remove());
      activeRipples.clear();
    };
  }, []);

  return <div ref={layerRef} aria-hidden="true" className="water-ripple-layer" />;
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
            borderRadius={0}
            className="h-10 w-10"
          >
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="flex h-10 w-10 items-center justify-center transition"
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
              className="hidden px-4 py-2 text-sm font-semibold transition hover:bg-darkblue hover:text-white md:inline-block dark:hover:bg-lightblue dark:hover:text-black"
            >
              View Resume ↗
            </a>
          </ElectricBorder>

          <ElectricBorder
            color="#0b2f8a"
            hoverOnly
            borderRadius={0}
            className="md:hidden"
          >
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="px-3 py-1.5 text-sm font-medium transition md:hidden"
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
            borderRadius={0}
            className="marquee-electric-border mr-6"
          >
            <div className="marquee-card flex w-56 shrink-0 items-center gap-4 bg-white/80 px-5 py-4 shadow-md dark:bg-white/5">
              <SkillLogos logos={skill.logos} size="sm" />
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
          <ElectricBorder color="#0b2f8a" hoverOnly borderRadius={0}>
            <div className="relative aspect-square w-64 overflow-hidden bg-black/5 shadow-2xl shadow-darkblue/40 sm:w-80 dark:bg-white/5 dark:shadow-darkblue">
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
            borderRadius={0}
          >
            <button
              onClick={() => setActive(filter)}
              className={`px-5 py-2 text-sm font-semibold transition ${
                active === filter
                  ? "bg-darkblue text-white dark:bg-lightblue"
                  : "text-darkblue hover:bg-darkblue/10 dark:text-white dark:hover:bg-white/10"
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
            borderRadius={0}
          >
            <article className="bg-white/70 p-6 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-darkblue/30 dark:bg-white/5 dark:hover:shadow-darkblue/60">
              <div className="flex items-center gap-4">
                <SkillLogos logos={skill.logos} />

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
                    className={`h-1.5 flex-1 ${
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
            borderRadius={0}
          >
            <button
              onClick={() => setActive(filter)}
              className={`px-5 py-2 text-sm font-semibold transition ${
                active === filter
                  ? "bg-darkblue text-white dark:bg-lightblue"
                  : "text-darkblue hover:bg-darkblue/10 dark:text-white dark:hover:bg-white/10"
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
              borderRadius={0}
            >
              <article className="grid overflow-hidden bg-white/70 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-darkblue/30 md:grid-cols-[1.25fr_1fr] dark:bg-white/5 dark:hover:shadow-darkblue/60">
                <div className="flex items-center p-6 md:p-10">
                  <ElectricBorder
                    color="#0b2f8a"
                    hoverOnly
                    borderRadius={0}
                    className="w-full"
                  >
                    <div className="w-full bg-white/60 shadow-sm dark:bg-black/40">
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
                    <span className="bg-darkblue/10 px-3 py-1 text-xs font-semibold text-darkblue dark:bg-darkblue dark:text-white">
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
                        <span className="h-1.5 w-1.5 shrink-0 bg-darkblue dark:bg-white" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {project.category && (
                    <span className="mt-6 w-fit border border-black/15 bg-black/5 px-4 py-1.5 text-sm dark:border-white/20 dark:bg-white/10">
                      {project.category}
                    </span>
                  )}

                  <div className="mt-auto pt-8">
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block border border-darkblue bg-darkblue px-6 py-3 text-sm font-semibold text-white transition hover:border-black hover:bg-black dark:border-lightblue dark:hover:border-white dark:hover:bg-white dark:hover:text-black"
                      >
                        Open app ↗
                      </a>
                    ) : (
                      <ElectricBorder
                        color="#0b2f8a"
                        hoverOnly
                        borderRadius={0}
                        className="w-fit"
                      >
                        <span className="inline-block cursor-not-allowed px-6 py-3 text-sm font-semibold text-black/40 dark:text-white/40">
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
              borderRadius={0}
            >
              <a
                href={contact.href}
                target={contact.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="flex items-center gap-4 bg-white/70 p-6 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-darkblue/30 dark:bg-white/5 dark:hover:shadow-darkblue/60"
              >
                <span className="brand-logo-holder flex h-14 w-14 shrink-0 items-center justify-center border border-black/10 bg-white dark:border-transparent">
                  <BrandLogo name={contact.icon} className="h-8 w-8" />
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
      <WaterRippleCursor />

      <div className="relative z-10 min-h-screen">
        <Navbar />

        <main>
          <section
            id="home"
            className="mx-auto grid min-h-[calc(100vh-65px)] max-w-6xl items-center gap-12 px-6 py-12 md:grid-cols-[1.4fr_1fr]"
          >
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
                <ElectricBorder
                  color="#0b2f8a"
                  hoverOnly
                  borderRadius={0}
                  className="inline-flex"
                >
                  <a
                    href="#work"
                    className="inline-flex h-14 items-center bg-darkblue px-6 text-sm font-semibold text-white transition hover:bg-black dark:bg-lightblue dark:text-white dark:hover:bg-white dark:hover:text-black"
                  >
                    View my best work &darr;
                  </a>
                </ElectricBorder>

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
                  className="flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <span className="brand-logo-holder flex h-6 w-6 items-center justify-center bg-white">
                    <BrandLogo name="github" className="h-4 w-4" />
                  </span>
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/jam-marcus-ondong-6683872b5/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 underline-offset-4 hover:underline"
                >
                  <span className="brand-logo-holder flex h-6 w-6 items-center justify-center bg-white">
                    <BrandLogo name="linkedin" className="h-4 w-4" />
                  </span>
                  LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <ElectricBorder
                color="#0b2f8a"
                hoverOnly
                borderRadius={0}
                className="w-64 sm:w-80"
              >
                <div className="relative aspect-square w-64 overflow-hidden bg-black/5 shadow-2xl shadow-darkblue/40 backdrop-blur-sm sm:w-80 dark:bg-white/5 dark:shadow-darkblue">
                  <Image
                    src="/jam-marcus-ondong.png"
                    alt="Portrait of Jam Marcus Ondong"
                    fill
                    sizes="(max-width: 640px) 256px, 320px"
                    className="object-contain object-bottom"
                    preload
                  />
                </div>
              </ElectricBorder>
            </div>
          </section>

          <section
            aria-label="GitHub contributions"
            className="mx-auto max-w-6xl px-6 pt-6"
          >
            <ContributionGraph />
          </section>

          <About />
          <Skills />
          <Work />
          <Contact />
        </main>

        <ElectricBorder
          color="#0b2f8a"
          hoverOnly
          borderRadius={0}
          className="h-10 w-10"
          style={{ position: "fixed", bottom: 24, right: 24, zIndex: 50 }}
        >
          <a
            href="#home"
            aria-label="Back to top"
            title="Back to top"
            className="flex h-10 w-10 items-center justify-center border border-darkblue bg-darkblue text-xl text-white shadow-lg transition hover:-translate-y-1 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-darkblue dark:border-lightblue dark:bg-lightblue dark:hover:border-white dark:hover:bg-white dark:hover:text-black dark:focus-visible:outline-white"
          >
            <span aria-hidden="true">↑</span>
          </a>
        </ElectricBorder>
      </div>
    </>
  );
}