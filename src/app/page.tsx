import Navbar from "./navbar";

const toolbox = [
  { title: "DESIGN", items: ["Figma"] },
  { title: "FRONTEND", items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS", "TypeScript"] },
  { title: "MOBILE", items: ["Android Studio"] },
  { title: "DEVOPS", items: ["Git", "GitHub", "Vercel"] },
];

const experience = [
  { role: "Freelance Designer-Developer", org: "Self-employed", date: "Present", text: "Creating responsive web interfaces and practical digital experiences for personal and client projects." },
  { role: "BSIT Student", org: "Holy Cross of Davao College", date: "2023 – Present", text: "Building a foundation in software development, user interface design, databases, and information systems." },
];

const builds = [
  { name: "Hiraema", year: "2026", text: "Crochet e-commerce website.", tags: ["HTML", "CSS", "JavaScript"], href: "#" },
  { name: "Registration UI", year: "2026", text: "Android registration screen rebuilt from a Figma design.", tags: ["Android Studio", "Figma"], href: "#" },
  { name: "This Portfolio", year: "2026", text: "Personal portfolio built with Next.js and Tailwind.", tags: ["Next.js", "TypeScript", "Tailwind"], href: "https://github.com/JamJam-418/JamMarcusOndongportfolio" },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-xs font-medium tracking-[0.25em] text-brand-soft">
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section id="home" className="relative overflow-hidden">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
          <div className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center px-6">
            <p className="mb-4 text-sm text-muted">Davao City, Philippines</p>
            <h1 className="text-6xl font-bold tracking-tight md:text-8xl">
              Jam<span className="text-brand">Marcus</span>
            </h1>
            <h2 className="mt-3 text-xl text-muted md:text-2xl">
              Designer &amp; Developer
            </h2>
            <div className="mt-8 flex gap-3">
              <a href="#contact" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-soft">
                Contact Me
              </a>
              <a href="#builds" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-white">
                View Work
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mx-auto max-w-6xl px-6 py-24">
          <Label>I — BLUEPRINT</Label>
          <h2 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            Design first, then <span className="text-brand">build it right.</span>
          </h2>
          <p className="mt-8 max-w-2xl leading-relaxed text-muted">
            I am a BSIT student who designs interfaces in Figma and turns them
            into clean, responsive experiences. I care about thoughtful visual
            details, accessible layouts, and making ideas practical on the web.
          </p>
        </section>

        {/* TOOLBOX */}
        <section id="toolbox" className="mx-auto max-w-6xl px-6 py-24">
          <Label>II — TOOLBOX</Label>
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Thoughtfully used <span className="text-brand">technologies.</span>
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {toolbox.map((g) => (
              <div key={g.title} className="rounded-2xl border border-white/10 p-6">
                <h3 className="mb-4 text-xs tracking-[0.2em] text-brand-soft">{g.title}</h3>
                <ul className="space-y-2 text-sm">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
          <Label>III — ROAD TO MASTERY</Label>
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Enrolled in <span className="text-brand">experience.</span>
          </h2>
          <ol className="mt-12 space-y-8 border-l border-white/10 pl-6">
            {experience.map((e) => (
              <li key={e.role} className="relative">
                <span className="absolute -left-[31px] top-2 h-2.5 w-2.5 rounded-full bg-brand" />
                <p className="text-xs text-muted">{e.date}</p>
                <h3 className="text-lg font-semibold">{e.role}</h3>
                <p className="text-sm text-brand-soft">{e.org}</p>
                <p className="mt-2 max-w-2xl text-sm text-muted">{e.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* BUILDS */}
        <section id="builds" className="mx-auto max-w-6xl px-6 py-24">
          <Label>IV — BUILDS</Label>
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Works <span className="text-brand">proudly crafted.</span>
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {builds.map((b) => {
              const content = (
                <>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-semibold">{b.name}</h3>
                  <span className="text-xs text-muted">{b.year}</span>
                </div>
                <p className="mt-3 text-sm text-muted">{b.text}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {b.tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-brand-soft">
                      {t}
                    </span>
                  ))}
                </div>
                </>
              );

              return b.href === "#" ? (
                <article key={b.name} className="group rounded-2xl border border-white/10 p-6">
                  {content}
                </article>
              ) : (
                <a
                  key={b.name}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/10 p-6 transition hover:border-brand hover:bg-brand/5"
                >
                  {content}
                </a>
              );
            })}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
            Let&apos;s build <span className="text-brand">something.</span>
          </h2>
          <ul className="mt-10 space-y-3 text-muted">
            <li><a className="hover:text-white" href="https://github.com/JamJam-418" target="_blank" rel="noopener noreferrer">github.com/JamJam-418</a></li>
          </ul>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-muted">
        © 2026 Jam Marcus
      </footer>
    </>
  );
}