import { useEffect, useState } from "react";
import { Preloader } from "./components/portfolio/Preloader";
import { ParticlePortrait } from "./components/portfolio/ParticlePortrait";
import { BreakoutGame } from "./components/portfolio/BreakoutGame";
import {
  Counter,
  Eyebrow,
  Reveal,
  SplitHeading,
  TiltCard,
} from "./components/portfolio/helpers";
import {
  certificates,
  hallOfFame,
  projects,
  services,
  stackRows,
  type Certificate,
} from "./components/portfolio/data";

const NAV = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "stack", label: "STACK" },
  { id: "work", label: "WORK" },
  { id: "research", label: "RESEARCH" },
  { id: "play", label: "PLAY" },
  { id: "contact", label: "CONTACT" },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function TitleWithAccent({ title, accent }: { title: string; accent: string }) {
  const idx = title.indexOf(accent);
  if (idx === -1) return <>{title}</>;
  return (
    <>
      {title.slice(0, idx)}
      <em className="accent-serif">{accent}</em>
      {title.slice(idx + accent.length)}
    </>
  );
}

export default function App() {
  const [introStage, setIntroStage] = useState<"playing" | "handoff" | "done">(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "done"
      : "playing",
  );
  const loading = introStage !== "done";
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const [dissolve, setDissolve] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<Certificate | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        setDissolve(Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.72))));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px" },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const copyEmail = async () => {
    const email = "vedanthore23@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`site intro-${introStage}`}>
      {loading && (
        <Preloader
          onHandoff={() => setIntroStage((s) => (s === "playing" ? "handoff" : s))}
          onDone={() => setIntroStage("done")}
        />
      )}

      <header className="nav">
        <button type="button" className="nav-brand" onClick={() => scrollToId("home")}>
          VEDANT HORE
        </button>
        <nav className={`nav-links ${menuOpen ? "is-open" : ""}`} aria-label="Primary">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${active === item.id ? "is-active" : ""}`}
              onClick={() => {
                setMenuOpen(false);
                scrollToId(item.id);
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          className="nav-burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
        <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} />
      </header>

      <main>
        {/* ---------------- HERO ---------------- */}
        <section id="home" className="hero">
          <div className="hero-portrait">
            <ParticlePortrait dissolve={dissolve} />
          </div>
          <h1 className="hero-word" aria-label="Portfolio - Vedant Hore">
            PORTFOLIO
          </h1>
          <div className="hero-meta">
            <p className="hero-role">
              <em>Offensive Security</em> Practice Lead
              <span className="hero-role-sub">VelocyVerse - SpectraIQ - Bug Bounty</span>
            </p>
            <div className="hero-stats" aria-label="Key numbers">
              <span>
                <strong>300+</strong> vulnerabilities
              </span>
              <span>
                <strong>100+</strong> hall of fame
              </span>
              <span>
                <strong>2+</strong> years
              </span>
            </div>
          </div>
          <button
            type="button"
            className="hero-scroll"
            onClick={() => scrollToId("about")}
            aria-label="Scroll to about section"
          >
            SCROLL
            <span className="hero-scroll-line" aria-hidden="true" />
          </button>
        </section>

        {/* ---------------- ABOUT ---------------- */}
        <section id="about" className="section">
          <Eyebrow>ABOUT ME</Eyebrow>
          <div className="about-grid">
            <SplitHeading lines={["Intro"]} className="heading-huge" />
            <Reveal className="about-card-wrap">
              <TiltCard className="about-card">
                <p>
                  I am <strong>Vedant Hore</strong>. Joined <strong>VelocyVerse</strong> in
                  April 2026 as a Security Analyst. Now Offensive Security Practice Lead
                  since December 2026, leading <strong>SpectraIQ</strong> and R&amp;D research
                  across web, API, cloud and mobile.
                </p>
                <p>
                  SpectraIQ is our VAPT automation product for security consultancies and
                  pentest firms, and I also head the R&amp;D incident and vendor research
                  initiative. My background is hands-on offensive security - authentication
                  bypass, broken access control and business logic flaws - combining manual
                  testing with custom tooling to find what automated scanners miss, with
                  responsible disclosure and practical remediation.
                </p>
                <p className="about-card-foot">
                  Finding the bugs others miss - then proving impact with evidence.
                </p>
              </TiltCard>
            </Reveal>
          </div>
          <Reveal className="stats-row">
            <Counter value={300} suffix="+" label="VULNERABILITIES REPORTED" />
            <Counter value={100} suffix="+" label="HALL OF FAME MENTIONS" />
            <Counter value={2} suffix="+" label="YEARS EXPERIENCE" />
          </Reveal>
        </section>

        {/* ---------------- STACK ---------------- */}
        <section id="stack" className="section section-stack">
          <Eyebrow>THE STACK</Eyebrow>
          <SplitHeading lines={["Weapons of", "|choice|"]} className="heading-big" />
          <div className="marquee-wrap">
            {stackRows.map((row, ri) => (
              <div className="marquee" key={ri}>
                <div className={`marquee-track ${ri % 2 === 1 ? "is-reverse" : ""}`}>
                  {[0, 1].map((copy) => (
                    <span className="marquee-row" key={copy} aria-hidden={copy === 1}>
                      {row.map((skill) => (
                        <span className="marquee-item" key={`${copy}-${skill}`}>
                          {skill}
                          <span className="marquee-dot" aria-hidden="true" />
                        </span>
                      ))}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- WORK / SERVICES ---------------- */}
        <section id="work" className="section">
          <Eyebrow>SERVICES</Eyebrow>
          <SplitHeading lines={["WHAT I", "|do best|"]} className="heading-big heading-right" />
          <div className="services">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 60}>
                <div className="service-row">
                  <span className="service-num">{String(i + 1).padStart(2, "0")}</span>
                  <div className="service-main">
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-desc">{service.description}</p>
                  </div>
                  <span className="service-arrow" aria-hidden="true">
                    &#8599;
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- RESEARCH ---------------- */}
        <section id="research" className="section">
          <Eyebrow>SELECTED WORK</Eyebrow>
          <SplitHeading lines={["FEATURED", "|research|"]} className="heading-big" />
          <div className="projects">
            {projects.map((project, i) => (
              <article
                className={`project ${i % 2 === 1 ? "project-flip" : ""}`}
                key={project.title}
              >
                <Reveal className="project-visual-wrap">
                  <TiltCard className="terminal" maxTilt={5}>
                    <div className="terminal-bar">
                      <span className="terminal-dot" />
                      <span className="terminal-dot" />
                      <span className="terminal-dot" />
                      <span className="terminal-title">vedant@research: ~/findings</span>
                    </div>
                    <pre className="terminal-body">{project.terminal.join("\n")}</pre>
                    <div className="terminal-foot">
                      <span
                        className={`severity ${
                          project.severity === "Critical" || project.severity === "High"
                            ? "severity-hot"
                            : ""
                        }`}
                      >
                        {project.severity.toUpperCase()}
                      </span>
                      <span className="project-status">{project.status.toUpperCase()}</span>
                    </div>
                  </TiltCard>
                </Reveal>
                <Reveal className="project-text" delay={90}>
                  <p className="project-index">{String(i + 1).padStart(2, "0")} / 06</p>
                  <h3 className="project-title">
                    <TitleWithAccent title={project.title} accent={project.accentWord} />
                  </h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.link && (
                    <a
                      className="project-link"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View project <span aria-hidden="true">&#8599;</span>
                    </a>
                  )}
                </Reveal>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- CERTIFICATES ---------------- */}
        <section id="certificates" className="section">
          <Eyebrow>CREDENTIALS</Eyebrow>
          <SplitHeading lines={["|certificates|"]} className="heading-big" />
          <div className="cert-grid">
            {certificates.map((cert, i) => (
              <Reveal key={cert.title} delay={(i % 3) * 70}>
                <button
                  type="button"
                  className="cert-card"
                  onClick={() => setLightbox(cert)}
                  aria-label={`View certificate ${cert.title}`}
                >
                  <TiltCard className="cert-tilt" maxTilt={7}>
                    <img src={cert.image} alt={cert.title} loading="lazy" />
                    <span className="cert-meta">
                      <span className="cert-title">{cert.title}</span>
                      <span className="cert-issuer">{cert.issued}</span>
                    </span>
                  </TiltCard>
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- HALL OF FAME ---------------- */}
        <section id="hall-of-fame" className="section">
          <Eyebrow>RECOGNITION</Eyebrow>
          <SplitHeading lines={["HALL OF", "|fame|"]} className="heading-big heading-right" />
          <div className="hof-grid">
            {hallOfFame.map((entry, i) => (
              <Reveal key={entry.name} delay={(i % 3) * 70}>
                <TiltCard className="hof-card" maxTilt={7}>
                  <img src={entry.image} alt={`${entry.name} hall of fame`} loading="lazy" />
                  <div className="hof-meta">
                    <span className="hof-name">{entry.name}</span>
                    <span className="hof-result">{entry.result}</span>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
            <Reveal className="hof-more-wrap" delay={70}>
              <TiltCard className="hof-card hof-more" maxTilt={5}>
                <span className="hof-more-count">
                  100<span className="hof-more-plus">+</span>
                </span>
                <span className="hof-more-text">
                  Hall of Fame mentions - and counting.{" "}
                  <em>These are just a few highlights.</em>
                </span>
                <span className="hof-more-sub">
                  Valid findings acknowledged across bug bounty programs and
                  private disclosures.
                </span>
              </TiltCard>
            </Reveal>
          </div>
        </section>

        {/* ---------------- PLAY ---------------- */}
        <section id="play" className="section">
          <Eyebrow>INTERACTIVE ARCADE</Eyebrow>
          <SplitHeading lines={["BREAK IT", "|if you can|"]} className="heading-big" />
          <Reveal>
            <p className="section-lede">
              A playable destructible dot matrix. Every pixel of FIND THE BUG is a brick -
              knock them all out without dropping the ball.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <BreakoutGame />
          </Reveal>
        </section>

        {/* ---------------- CONTACT ---------------- */}
        <section id="contact" className="section section-contact">
          <Eyebrow>AVAILABLE FOR SECURITY RESEARCH AND ADVISORY</Eyebrow>
          <SplitHeading lines={["LET'S BUILD", "|secure|", "SYSTEMS."]} className="heading-contact" />
          <div className="contact-grid">
            <Reveal>
              <p className="section-lede">
                Interested in security research collaboration, responsible disclosure
                coordination, or just want to connect? Feel free to reach out.
              </p>
              <div className="contact-ctas">
                <a className="btn btn-accent" href="mailto:vedanthore23@gmail.com">
                  Start a conversation <span aria-hidden="true">&#8599;</span>
                </a>
                <button type="button" className="btn btn-outline" onClick={copyEmail}>
                  {copied ? "Email copied" : "Copy email"}
                </button>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="info-card">
                <div className="info-row">
                  <span className="info-label">EMAIL</span>
                  <a href="mailto:vedanthore23@gmail.com">vedanthore23@gmail.com</a>
                </div>
                <div className="info-row">
                  <span className="info-label">LOCATION</span>
                  <span>Mumbai</span>
                </div>
                <div className="info-row">
                  <span className="info-label">FOCUS</span>
                  <span>Offensive Security - VAPT - Bug Bounty</span>
                </div>
                <div className="info-row">
                  <span className="info-label">ELSEWHERE</span>
                  <span className="info-links">
                    <a href="https://github.com/loopXvedant" target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                    <a
                      href="https://www.linkedin.com/in/vedant-hore-52b200395/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="https://x.com/hore_vedan53129?s=21"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      X
                    </a>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>&copy; 2026 Vedant Hore</span>
        <span className="footer-mid">$ find . -type vuln</span>
        <button type="button" className="footer-top" onClick={() => scrollToId("home")}>
          Back to top <span aria-hidden="true">&#8593;</span>
        </button>
      </footer>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate ${lightbox.title}`}
          onClick={() => setLightbox(null)}
        >
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.image} alt={lightbox.title} />
            <figcaption>
              <strong>{lightbox.title}</strong>
              <span>{lightbox.issued}</span>
            </figcaption>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close certificate view"
            >
              &times;
            </button>
          </figure>
        </div>
      )}
    </div>
  );
}
