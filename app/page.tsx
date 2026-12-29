'use client';

import Image from 'next/image';
import {useEffect, useRef, useState} from 'react';
import {motion, useReducedMotion} from 'framer-motion';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {EMAIL, NAV, PROJECTS, SKILL_GROUPS, SOCIALS, type Project} from './data';
import {Brand, Gallery, Magic, Tabs} from './magic';

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) =>
        gsap.from(el, {y: 28, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: {trigger: el, start: 'top 88%', once: true}}),
      );
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false);
        dialog.current?.close();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (active) dialog.current?.showModal();
    else dialog.current?.close();
  }, [active]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div ref={root}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <a className="logo" href="#top">
          ar<span>.</span>
        </a>
        <button className="menu" type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="site-nav">
          Menu {menu ? '−' : '+'}
        </button>
        <nav id="site-nav" className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <Magic />
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="hero-top">
            <span>
              <i /> BASED IN HYDERABAD, INDIA
            </span>
            <span>FULL-STACK DEVELOPER · 2026</span>
          </div>
          <motion.div initial={reduced ? false : {opacity: 0, y: 24}} animate={{opacity: 1, y: 0}} transition={{duration: 0.8}}>
            <p className="eyebrow">HELLO, I&apos;M ABDUL RAHEEM</p>
            <h1>
              Full-stack
              <br />
              <em>developer.</em>
              <span className="asterisk">✳</span>
            </h1>
          </motion.div>
          <div className="hero-bottom">
            <div className="hero-copy">
              <p>I build useful products from the interface through the API, data model, and deployment.</p>
              <div className="hero-ctas">
                <a className="btn btn-primary" href="#work">
                  View Work
                </a>
                <a className="btn" href="https://github.com/raheemisraheem" target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a className="btn" href="https://www.linkedin.com/in/abdul-raheem-quraishi-08319829b" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a className="btn" href="#contact">
                  Contact
                </a>
                <button className="btn" type="button" onClick={copyEmail}>
                  {copied ? 'Email copied' : 'Copy Email'}
                </button>
              </div>
            </div>
            <span className="mono">
              SELECTED WORK
              <br />
              01 — 04
            </span>
          </div>
        </section>

        <section id="work">
          <div className="section-label">
            01 / SELECTED WORK <span>2025 — 2026</span>
          </div>
          <h2 className="reveal">
            Things I&apos;ve <em>built.</em>
          </h2>
          <div className="projects">
            {PROJECTS.map((project) => (
              <article key={project.id} className={`project reveal${project.id === '01' ? ' featured' : ''}`}>
                <button
                  className={`art ${project.className}`}
                  type="button"
                  onClick={() => setActive(project)}
                  aria-haspopup="dialog"
                >
                  <span className="art-index">PROJECT / {project.id}</span>
                  <strong>{project.mark}</strong>
                  <span className="art-arrow">↗</span>
                  <small>VIEW DETAILS</small>
                </button>
                <div className="project-info">
                  <span className="mono">{project.type}</span>
                  <div className="project-title">
                    <span className="mark-icon" aria-hidden="true">
                      {project.name.slice(0, 2)}
                    </span>
                    <h3>{project.name}</h3>
                  </div>
                  <p>{project.desc}</p>
                  <span className="stack">{project.stack.join(' · ')}</span>
                  <div className="project-links">
                    <button className="text-link" type="button" onClick={() => setActive(project)}>
                      View Details
                    </button>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        Live site ↗
                      </a>
                    )}
                    {project.source && (
                      <a href={project.source} target="_blank" rel="noreferrer">
                        Source ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience">
          <div className="section-label">
            02 / EXPERIENCE <span>EDUCATION & INTERNSHIP</span>
          </div>
          <h2 className="reveal">
            A clear <em>timeline.</em>
          </h2>
          <ol className="timeline reveal">
            <li>
              <span className="mono">2026</span>
              <div>
                <h3>B.E. Information Technology</h3>
                <p>Undergraduate degree · Hyderabad, India</p>
              </div>
            </li>
            <li>
              <span className="mono">JAN — JUN 2025</span>
              <div>
                <h3>FabricFury</h3>
                <p>Full Stack Web Developer Intern</p>
              </div>
            </li>
          </ol>
        </section>

        <section id="about">
          <div className="section-label">
            03 / ABOUT <span>BEHIND THE SCREEN</span>
          </div>
          <div className="about-grid reveal">
            <div className="portrait">
              <Image
                src="/portrait.webp"
                alt="Abdul standing in a snowy forest wearing a dark coat and scarf"
                width={900}
                height={1200}
                priority
              />
              <span>FIG. 01 — ABDUL / OUTSIDE WORK</span>
            </div>
            <div>
              <h2>
                More than
                <br />
                <em>code.</em>
              </h2>
              <p>
                I&apos;m a full-stack developer and Information Technology graduate based in Hyderabad. I enjoy making the
                web more useful, learning how systems work, and turning ideas into real products.
              </p>
              <p>
                Beyond development, I&apos;m a technology enthusiast, a Potterhead (as you might have noticed in the top
                right — Lumos &amp; Nox), and a footballer who enjoys learning, collaborating, and contributing to
                communities that create real impact.
              </p>
              <div className="tags">
                <span>FULL-STACK DEVELOPER</span>
                <span>B.E. IT · 2026</span>
                <span>HYDERABAD, INDIA</span>
              </div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="section-label">
            04 / TECH STACK <span>WHAT I WORK WITH</span>
          </div>
          <h2 className="reveal">
            Under the <em>hood.</em>
          </h2>
          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div className="skill reveal" key={group.id}>
                <span className="mono">/{group.id}</span>
                <h3>{group.title}</h3>
                <div className="brand-grid">
                  {group.items.map(([name, slug]) => (
                    <Brand key={name} name={name} slug={slug} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="communities">
          <div className="section-label">
            05 / COMMUNITY <span>EVENTS & OPEN SOURCE</span>
          </div>
          <h2 className="reveal">
            Community &amp; <em>leadership.</em>
          </h2>
          <div className="community-grid">
            <article className="community-card reveal">
              <span className="mono">01 / HACKATHONS</span>
              <h3>
                <span className="mark-icon" aria-hidden="true">
                  HP
                </span>
                <span>HackPrix</span>
              </h3>
              <span className="community-role">Organiser · Community contributor</span>
              <p>
                A community of developers, designers, and innovators brought together through hackathons, workshops, and
                collaborative problem-solving.
              </p>
              <p>I contributed to event organisation, community engagement, and social media across HackPrix seasons.</p>
              <Gallery
                photos={[
                  {src: '/hackprix-1.jpg', alt: 'HackPrix organisers on stage'},
                  {src: '/hackprix-2.jpg', alt: 'HackPrix team with awards'},
                ]}
              />
              <a href="https://www.hackprix.tech/" target="_blank" rel="noreferrer">
                Explore HackPrix ↗
              </a>
            </article>
            <article className="community-card reveal">
              <span className="mono">02 / OPEN SOURCE</span>
              <h3>
                <span className="mark-icon" aria-hidden="true">
                  CW
                </span>
                <span>CodeWaveHub</span>
              </h3>
              <span className="community-role">Social media &amp; marketing lead</span>
              <p>
                A student-led open-source technology community focused on practical learning through projects, mentorship,
                workshops, and hackathons.
              </p>
              <p>I supported community outreach, communications, and marketing initiatives.</p>
              <Gallery
                photos={[
                  {src: '/cwh-1.jpg', alt: 'CodeWaveHub Hacktoberfest team'},
                  {src: '/cwh-2.jpg', alt: 'CodeWaveHub open source celebration'},
                ]}
              />
              <a href="https://codewavehub.in/" target="_blank" rel="noreferrer">
                Explore CodeWaveHub ↗
              </a>
            </article>
          </div>
          <p className="community">Also involved with IEEE LIET through technical workshops and networking.</p>
        </section>

        <section id="contact">
          <div className="section-label">
            06 / CONTACT <span>SAY HELLO</span>
          </div>
          <h2 className="reveal">
            Let&apos;s make
            <br />
            <em>something.</em>
          </h2>
          <p className="contact-lead">The fastest way to reach me is email. GitHub, LinkedIn, and X are open as well.</p>
          <a className="email" href={`mailto:${EMAIL}`}>
            {EMAIL} ↗
          </a>
          <button className="copy" type="button" onClick={copyEmail}>
            {copied ? 'Copied!' : 'Copy email'}
          </button>
          <div className="social">
            {SOCIALS.map((item) => (
              <a key={item.slug} href={item.url} target="_blank" rel="noopener noreferrer">
                <Brand name={item.name} slug={item.slug} /> ↗
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-row">
          <a className="logo" href="#top">
            ar<span>.</span>
          </a>
          <Tabs />
          <span>© 2026 ABDUL RAHEEM</span>
        </div>
        <div className="footer-links">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button type="button" onClick={copyEmail}>
            {copied ? 'Copied' : 'Copy email'}
          </button>
          {SOCIALS.filter((item) => item.slug !== 'instagram').map((item) => (
            <a key={item.slug} href={item.url} target="_blank" rel="noopener noreferrer">
              {item.name}
            </a>
          ))}
        </div>
        <div className="house-strip">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="footer-row">
          <span>Mischief managed ✦</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>

      <dialog
        ref={dialog}
        className="project-dialog"
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {active && (
          <div className="project-sheet">
            <div className="project-sheet-top">
              <span className="mono">
                PROJECT / {active.id} · {active.type}
              </span>
              <button type="button" className="photo-close" onClick={() => dialog.current?.close()} aria-label="Close project details">
                ×
              </button>
            </div>
            <h3>{active.name}</h3>
            <section>
              <h4>Overview</h4>
              <p>{active.overview}</p>
            </section>
            <section>
              <h4>Key engineering highlights</h4>
              <ul>
                {active.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h4>Tech stack</h4>
              <div className="chip-row">
                {active.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </section>
            <section>
              <h4>Live &amp; source links</h4>
              <div className="project-links">
                {active.live && (
                  <a href={active.live} target="_blank" rel="noreferrer">
                    Live site ↗
                  </a>
                )}
                {active.source && (
                  <a href={active.source} target="_blank" rel="noreferrer">
                    Source ↗
                  </a>
                )}
              </div>
            </section>
          </div>
        )}
      </dialog>
    </div>
  );
}
