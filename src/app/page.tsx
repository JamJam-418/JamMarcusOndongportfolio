"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const links = [
{ label: "About", href: "#about" },
{ label: "Work", href: "#work" },
{ label: "Experience", href: "#experience" },
{ label: "Contact", href: "#contact" },
];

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

function Loader() {
return (
<div role="status" aria-label="Loading portfolio" className="dark portfolio-loader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white" >
<div className="relative flex h-40 w-40 items-center justify-center">
<div className="absolute inset-0 animate-pulse rounded-full border border-dashed border-lightblue/50" />
<div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-lightblue bg-white text-3xl font-black text-black">
JM
</div>
</div>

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

function Navbar() {
const [open, setOpen] = useState(false);
const dark = useSyncExternalStore(
subscribeToTheme,
getThemeSnapshot,
getServerThemeSnapshot,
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
<a href="#home" className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black text-sm font-black dark:border-lightblue" >
JM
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

      <button
        onClick={toggleTheme}
        aria-label="Toggle dark mode"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-black/20 transition hover:border-darkblue dark:border-white/25 dark:hover:border-lightblue"
      >
        {dark ? "☀" : "☾"}
      </button>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="hidden border border-black px-4 py-2 text-sm font-semibold transition hover:border-darkblue hover:bg-darkblue hover:text-white md:inline-block dark:border-white dark:hover:border-lightblue dark:hover:bg-lightblue dark:hover:text-black"
      >
        View Resume ↗
      </a>

      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
        className="rounded-md border border-black/20 px-3 py-1.5 text-sm font-medium md:hidden dark:border-white/25"
      >
        {open ? "Close" : "Menu"}
      </button>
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
          <div className="flex aspect-[4/5] w-full max-w-sm items-center justify-center border-2 border-dashed border-black/30 bg-black/5 text-sm font-medium text-black/50 backdrop-blur-sm dark:border-white/30 dark:bg-white/5 dark:text-white/50">
            Profile photo here
          </div>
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

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#work"
              className="bg-darkblue px-6 py-3 text-sm font-semibold text-white transition hover:bg-black dark:bg-lightblue dark:text-black dark:hover:bg-white"
            >
              View my best work &darr;
            </a>
            <a
              href="/resume.pdf"
              download
              className="border border-black px-6 py-3 text-sm font-semibold transition hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
            >
              Download résumé
            </a>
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
              href="#"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-darkblue dark:hover:text-lightblue"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <h2 className="text-3xl font-bold">About</h2>
      </section>
      <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <h2 className="text-3xl font-bold">Work</h2>
      </section>
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <h2 className="text-3xl font-bold">Experience</h2>
      </section>
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <h2 className="text-3xl font-bold">Contact</h2>
      </section>
    </main>
  </div>
</>
);
}