import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { ArrowUpRight, Download, ExternalLink, Sun, Moon, Play } from "lucide-react";
import XIcon from "@mui/icons-material/X";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import Experience from "./experience";
import ContactForm from "./contactForm";
import { Contributions } from "./contribution";
import LiveAge from "./dob";
import IntroSequence from "./intro";
import { projects, skills } from "../data";
import { ArchDefs, Diya, Lotus, Mandala, TempleBorder, Toran } from "./ornaments";
import { toDevanagari } from "../lib/utils";
import { OrnateCard, SectionTitle } from "./frame";

const socials = [
  { icon: <GitHubIcon fontSize="small" />, href: "https://github.com/ashwani1122", label: "GitHub" },
  { icon: <LinkedInIcon fontSize="small" />, href: "https://www.linkedin.com/in/ashwani-singh-308081303", label: "LinkedIn" },
  { icon: <XIcon fontSize="small" />, href: "https://x.com/243ashwani", label: "X" },
  { icon: <InstagramIcon fontSize="small" />, href: "https://www.instagram.com/ashwani123950", label: "Instagram" },
];

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Journey" },
  { id: "projects", label: "Works" },
  { id: "contact", label: "Contact" },
];

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  duration: `${11 + (i % 5) * 2.3}s`,
  delay: `${-(i * 1.9)}s`,
  drift: `${(i % 2 ? 1 : -1) * (30 + (i * 13) % 70)}px`,
  color: ["#e8790f", "#f6a31b", "#b3172b", "#ffc73a"][i % 4],
  scale: 0.7 + (i % 3) * 0.25,
}));

function FallingPetals() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: p.left,
              background: p.color,
              animationDuration: p.duration,
              animationDelay: p.delay,
              "--drift": p.drift,
              scale: String(p.scale),
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

function RisingText({ text, start = 0, step = 0.055, className = "" }: { text: string; start?: number; step?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span key={i} aria-hidden="true" className="rise" style={{ animationDelay: `${start + i * step}s` }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

const INTRO_SESSION_KEY = "portfolio:intro-played";

function shouldPlayIntro() {
  if (typeof window === "undefined") return false;
  try {
    const intro = new URLSearchParams(window.location.search).get("intro");
    if (intro === "0" || intro === "false") return false;
    if (intro === "1" || intro === "true") return true;
    if (sessionStorage.getItem(INTRO_SESSION_KEY) === "1") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return true;
  } catch {
    return true;
  }
}

export default function Portfolio() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [showIntro, setShowIntro] = useState(shouldPlayIntro);
  const [ready, setReady] = useState(() => !showIntro);
  const [introRun, setIntroRun] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll reveal for every `.reveal` element.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      /* ignore */
    }
    document.documentElement.style.overflow = "";
    setReady(true);
    setShowIntro(false);
  }, []);

  const replayIntro = useCallback(() => {
    window.scrollTo(0, 0);
    setReady(false);
    setIntroRun((run) => run + 1);
    setShowIntro(true);
  }, []);

  return (
    <>
      <ArchDefs />
      <div
        data-ready={ready ? "true" : "false"}
        inert={showIntro && !ready ? true : undefined}
        className="paper-grain bg-rangoli relative min-h-screen overflow-x-clip bg-paper font-body text-ink"
      >
        {/* Nav */}
        <header
          className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
            scrolled ? "bg-paper/85 shadow-[0_8px_30px_-20px_rgba(90,20,10,0.6)] backdrop-blur-md" : "bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
            <a href="#home" className="group flex items-center gap-2.5">
              <Mandala className="h-9 w-9 text-kumkum transition-transform duration-[1.5s] group-hover:rotate-180" />
              <span className="leading-none">
                <span className="block font-display text-xl text-ink">Ashwani</span>
                <span className="block font-deva text-xs text-kumkum">अश्वनी सिंह</span>
              </span>
            </a>
            <div className="flex items-center gap-2 sm:gap-6">
              <nav className="hidden items-center gap-6 sm:flex">
                {NAV.map((n) => (
                  <a
                    key={n.id}
                    href={`#${n.id}`}
                    className="relative font-serif text-lg font-semibold text-ink after:absolute after:-bottom-0.5 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:bg-kumkum after:transition-all hover:text-kumkum hover:after:w-full"
                  >
                    {n.label}
                  </a>
                ))}
                <a href="/Myresume.pdf" target="_blank" className="font-serif text-lg font-semibold text-ink hover:text-kumkum">
                  Resume
                </a>
              </nav>
              <button
                onClick={() => setIsDark(!isDark)}
                aria-label={isDark ? "Switch to day theme" : "Switch to night theme"}
                className="grid h-10 w-10 place-items-center rounded-full border border-gold bg-card text-kumkum transition hover:rotate-45 hover:bg-kumkum hover:text-paper"
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            </div>
          </div>
          {scrolled && <TempleBorder className="h-[8px] opacity-80" />}
        </header>

        {/* Hero */}
        <section key={introRun} id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[72px]">
          <div className="absolute inset-x-0 top-[68px] z-10">
            <Toran />
          </div>
          <FallingPetals />
          {/* Warm sun-glow wash */}
          <div className="pointer-events-none absolute -right-40 top-10 h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(233,177,12,0.28),transparent_65%)]" />
          <div className="pointer-events-none absolute -left-52 bottom-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(179,23,43,0.16),transparent_65%)]" />

          <div className="relative z-[2] mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-6 pb-16 pt-28 md:grid-cols-[1.15fr_1fr] md:pt-24">
            <div>
              <p className="fade-up mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-card/70 px-4 py-1.5 text-sm text-ink-soft" style={{ animationDelay: "0.1s" }}>
                <span className="h-2 w-2 animate-pulse rounded-full bg-peacock" />
                <LiveAge />
              </p>
              <p className="fade-up font-deva text-3xl text-kumkum sm:text-4xl" style={{ animationDelay: "0.2s" }}>
                नमस्ते, मैं अश्वनी हूँ
              </p>
              <h1 className="mt-2 font-display text-[clamp(3.4rem,9vw,7.2rem)] leading-[0.95] text-ink">
                <RisingText text="Ashwani" start={0.35} />
                <br />
                <span className="rise text-gilded pr-2" style={{ animationDelay: "0.8s" }}>
                  Singh
                </span>
              </h1>
              <p className="fade-up mt-6 max-w-lg font-serif text-2xl italic leading-snug text-ink-soft" style={{ animationDelay: "1.2s" }}>
                Full Stack &amp; AI Engineer building agentic products, premium user experiences and meaningful developer
                tools, with the patience of a miniature painter.
              </p>

              <div className="fade-up mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "1.45s" }}>
                <a
                  href="#projects"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-kumkum px-7 py-3.5 font-semibold text-[#fff6e5] shadow-[0_12px_30px_-10px_var(--kumkum)] transition hover:-translate-y-0.5"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  See my works <ArrowUpRight size={18} />
                </a>
                <a
                  href="/Myresume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full border-2 border-gold px-7 py-3 font-semibold text-ink transition hover:bg-gold hover:text-paper"
                >
                  Resume <Download size={17} />
                </a>
              </div>

              <div className="fade-up mt-8 flex items-center gap-3 pl-2" style={{ animationDelay: "1.7s" }}>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 rotate-45 place-items-center border border-gold bg-card/80 text-ink transition hover:-translate-y-1 hover:bg-kumkum hover:text-paper"
                  >
                    <span className="-rotate-45">{s.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Jharokha portrait inside a turning mandala */}
            <div className="relative mx-auto grid aspect-square w-full max-w-[460px] place-items-center">
              <div className="bloom absolute inset-0" style={{ animationDelay: "0.2s" }}>
                <Mandala className="spin-slow h-full w-full text-gold opacity-80" />
              </div>
              <div className="bloom absolute inset-[11%]" style={{ animationDelay: "0.45s" }}>
                <Mandala className="spin-slower-rev h-full w-full text-kumkum opacity-35" />
              </div>
              <div className="bloom relative w-[54%]" style={{ animationDelay: "0.7s" }}>
                <div className="arch bg-gradient-to-b from-haldi via-gold to-kumkum p-[5px]">
                  <div className="arch bg-paper p-[5px]">
                    <img src="/assets/profile.png" alt="Portrait of Ashwani Singh" className="arch block aspect-[3/4] w-full object-cover" />
                  </div>
                </div>
                <Lotus className="absolute -bottom-5 left-1/2 h-10 w-16 -translate-x-1/2 drop-shadow" />
              </div>
            </div>
          </div>

          <a href="#about" className="relative z-[2] mx-auto mb-6 flex flex-col items-center font-serif italic text-ink-soft hover:text-kumkum">
            scroll
            <span className="mt-1 h-10 w-px animate-pulse bg-gradient-to-b from-gold to-transparent" />
          </a>
          <TempleBorder />
        </section>

        <main className="relative z-[2] mx-auto max-w-6xl px-6">
          {/* About */}
          <section id="about" className="py-28">
            <SectionTitle index={1} title="About" hindi="परिचय" meaning="parichay: an introduction" />
            <div className="reveal mx-auto max-w-3xl">
              <OrnateCard className="px-8 py-10 sm:px-14">
                <p className="font-serif text-2xl leading-relaxed text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-kumkum">
                  Self-taught developer driven by curiosity, execution, and the ambition to build technology that creates
                  real impact. Passionate about architecting agentic products, crafting refined user experiences, and
                  exploring where software meets AI. Focused on moving fast, thinking deeply, and turning ambitious ideas
                  into production-ready products.
                </p>
              </OrnateCard>
            </div>
          </section>
        </main>

        {/* Skills: woven like a sari border */}
        <section className="relative z-[2] py-10">
          <div className="mx-auto max-w-6xl px-6">
            <SectionTitle index={2} title="Skills" hindi="कौशल" meaning="kaushal: the craft in the hands" />
          </div>
          <div className="reveal relative -rotate-1 bg-kumkum py-0 shadow-[0_20px_50px_-25px_rgba(120,10,20,0.8)]">
            <TempleBorder flip />
            <div className="overflow-hidden py-5">
              <div className="animate-marquee flex w-max">
                {[...skills, ...skills].map((skill, i) => (
                  <span key={`${skill}-${i}`} className="flex items-center gap-6 px-6 font-display text-2xl whitespace-nowrap text-[#fff3d6] sm:text-3xl">
                    {skill}
                    <span className="text-haldi">✺</span>
                  </span>
                ))}
              </div>
            </div>
            <TempleBorder />
          </div>
        </section>

        <main className="relative z-[2] mx-auto max-w-6xl px-6">
          <Experience />

          {/* Projects */}
          <section id="projects" className="py-28">
            <SectionTitle index={4} title="Works" hindi="कृतियाँ" meaning="kritiyan: things made with care" />
            <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
              {projects.map((project, i) => (
                <article
                  key={project.title}
                  className={`reveal group ${i % 2 === 1 ? "md:mt-24" : ""}`}
                  style={{ transitionDelay: `${(i % 2) * 120}ms` }}
                >
                  <div className="relative">
                    <div className="arch bg-gradient-to-b from-haldi via-gold to-kumkum p-[4px] transition-transform duration-500 group-hover:-translate-y-2">
                      <div className="arch bg-rangoli bg-paper-2 px-4 pb-4 pt-[30%] sm:px-5 sm:pb-5">
                        <div className="grid aspect-[16/10] place-items-center overflow-hidden rounded-sm border border-line bg-ink/[0.06] p-2 shadow-[0_10px_30px_-18px_rgba(60,10,10,0.7)]">
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            className="max-h-full max-w-full rounded-[2px] object-contain sepia-[0.45] transition duration-700 group-hover:sepia-0"
                          />
                        </div>
                      </div>
                    </div>
                    <span className="absolute left-1/2 top-[13%] -translate-x-1/2 rounded-full bg-kumkum px-3 py-0.5 font-deva text-lg text-[#fff3d6] shadow">
                      {toDevanagari(i + 1)}
                    </span>
                  </div>
                  <div className="mt-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-3xl text-ink transition-colors group-hover:text-kumkum">{project.title}</h3>
                      <span className="font-serif text-lg italic text-gold">{project.year}</span>
                    </div>
                    <p className="mt-2 leading-relaxed text-ink-soft">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-line bg-card px-3 py-0.5 text-sm text-ink">
                          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-kumkum align-middle" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap gap-5 font-serif text-lg font-semibold">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-kumkum underline decoration-gold decoration-2 underline-offset-4 hover:decoration-kumkum">
                        Source <ExternalLink size={14} />
                      </a>
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-kumkum underline decoration-gold decoration-2 underline-offset-4 hover:decoration-kumkum">
                          Website <ExternalLink size={14} />
                        </a>
                      )}
                      {project.demo && (
                        <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-kumkum underline decoration-gold decoration-2 underline-offset-4 hover:decoration-kumkum">
                          Watch demo <Play size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <Contributions isDark={isDark} />

          {/* Contact */}
          <section id="contact" className="py-28">
            <SectionTitle index={6} title="Contact" hindi="संपर्क" meaning="sampark: let us connect" />
            <div className="reveal mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_1.3fr]">
              <div className="flex flex-col justify-center">
                <Diya className="mb-4 h-16 w-16" />
                <p className="font-serif text-3xl leading-snug text-ink">
                  Have a startup idea, want to collaborate, or need help building agentic products?
                </p>
                <p className="mt-4 text-lg text-ink-soft">The lamp is lit and my inbox is always open.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-gold bg-card px-4 py-2 text-ink transition hover:bg-kumkum hover:text-paper"
                    >
                      {s.icon}
                      {s.label}
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>
              <OrnateCard className="p-7 sm:p-10">
                <ContactForm />
              </OrnateCard>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="relative z-[2] overflow-hidden bg-[#4a0711] text-[#f4d58a]">
          <TempleBorder flip />
          <Mandala className="spin-slow pointer-events-none absolute -bottom-64 left-1/2 h-[520px] w-[520px] -translate-x-1/2 text-[#e0b45a] opacity-20" />
          <div className="relative mx-auto flex max-w-6xl flex-col items-center px-6 py-16 text-center">
            <p className="font-deva text-6xl text-[#fff3d6] sm:text-7xl">धन्यवाद</p>
            <p className="mt-2 font-serif text-xl italic">dhanyavaad: thank you for visiting</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm tracking-wide text-[#f4d58a]/80">
              <span>© 2026 Ashwani Singh</span>
              <span>Built with React + Tailwind</span>
              <button type="button" onClick={replayIntro} className="underline decoration-[#e0b45a] underline-offset-4 hover:text-[#fff3d6]">
                ↻ Open the doors again
              </button>
            </div>
          </div>
        </footer>
      </div>

      {showIntro && <IntroSequence key={introRun} onReveal={() => setReady(true)} onComplete={finishIntro} />}
    </>
  );
}
