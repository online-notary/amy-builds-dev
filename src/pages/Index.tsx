// Amy Builds — homepage (keeps the original dark design: icon side menu,
// sticky profile card, yellow accent) with updated content.
import { useEffect, useState } from "react";
import {
  FiHome, FiUser, FiBriefcase, FiAward, FiFolder, FiMessageSquare, FiMail,
  FiCalendar, FiLinkedin, FiFileText, FiCheck, FiMoon, FiSun,
} from "react-icons/fi";
import heroPhoto from "../../assets/img/all-images/hero/amy-patterson.jpg";
import logo from "../../assets/img/logo/Amy.png";

const BOOKING_URL = "https://links.mediadrops.net/widget/bookings/amybuilds-consultation";
const EMAIL = "amy@mediadrops.net";
const LINKEDIN_URL = "https://www.linkedin.com/in/amylynnpatterson/";
const RESUME_URL = "/Amy_Patterson_Resume.pdf";
const JOTFORM_URL = "https://form.jotform.com/261023362146144";
const PORTFOLIO_IMG = "https://nlreaioieilakocwthha.supabase.co/storage/v1/object/public/portfolio/";

const navLinks = [
  { id: "home", label: "Home", Icon: FiHome },
  { id: "about", label: "About", Icon: FiUser },
  { id: "services", label: "Services", Icon: FiBriefcase },
  { id: "skills", label: "Skills", Icon: FiAward },
  { id: "portfolio", label: "Portfolio", Icon: FiFolder },
  { id: "testimonials", label: "Testimonials", Icon: FiMessageSquare },
  { id: "contact", label: "Contact", Icon: FiMail },
];

const offers = [
  {
    name: "Monthly App Support",
    price: "From $1,500/month",
    pitch: "I keep your business app running, patched and fixed fast.",
    points: [
      "Bug fixes and small improvements",
      "Security and framework updates",
      "SQL Server performance tuning",
      "A developer who already knows your system",
    ],
    featured: true,
  },
  {
    name: ".NET Upgrade Health Check",
    price: "$2,500 fixed",
    pitch:
      ".NET 8 and .NET 9 reached end of support on November 10, 2026. I'll tell you exactly what it takes to get current.",
    points: [
      "Code, package and database review",
      "Security risks ranked by urgency",
      "Written upgrade plan to .NET 10",
      "Fixed-price quote for the work",
    ],
    featured: false,
  },
  {
    name: "Custom Builds",
    price: "Fixed-price projects",
    pitch: "Internal tools, client portals and dashboards built to fit how you work.",
    points: [
      "Portals, dashboards and reporting",
      "React front ends on .NET or Supabase",
      "Integrations with the tools you already use",
      "Rolls into monthly support when done",
    ],
    featured: false,
  },
];

const skillGroups = [
  { title: "Back end", items: ["C# / .NET", "ASP.NET MVC", "Web API", "REST APIs", "Microservices", "Entity Framework", "ADO.NET", "LINQ"] },
  { title: "Front end", items: ["React", "Next.js", "Angular", "Blazor", "TypeScript", "JavaScript", "HTML5 / CSS3", "Tailwind CSS", "Bootstrap"] },
  { title: "Data", items: ["SQL Server", "T-SQL", "Stored procedures", "SSRS", "Supabase", "Database design", "Performance tuning"] },
  { title: "Enterprise", items: ["Active Directory / LDAP", "SharePoint", "Kentico CMS", "Git", "CI/CD pipelines", "Agile / Scrum"] },
];

const projects = [
  {
    name: "Food Ease Counseling",
    tag: "Security fix",
    img: `${PORTFOLIO_IMG}0.0658591960812458.jpg`,
    text: "Found and removed a malicious WordPress plugin that injected a fake form to trick visitors into handing over sensitive data. Cleaned the live site and closed the hole.",
  },
  {
    name: "Brightness Financial",
    tag: "Rebuild",
    img: `${PORTFOLIO_IMG}0.09657145661470601.jpg`,
    text: "Redesigned and rebuilt with Next.js, Tailwind CSS and Supabase for faster load times, better mobile use and cleaner navigation.",
  },
  {
    name: "24 Hour Realty",
    tag: "Website",
    img: `${PORTFOLIO_IMG}0.506064853744253.jpg`,
    text: "Built and maintain the web presence for a real estate brokerage that promises round-the-clock service.",
  },
  {
    name: "Spenner Services",
    tag: "Website",
    img: `${PORTFOLIO_IMG}0.3346522312836697.jpg`,
    text: "A clean, responsive website built around their message of empowering healthcare teams.",
  },
  {
    name: "Notary Page",
    tag: "Web app",
    img: `${PORTFOLIO_IMG}0.7870212756256413.jpg`,
    text: "A searchable directory that helps people find notary services.",
  },
];

const testimonials = [
  {
    quote:
      "She assumed responsibilities for two of my incomplete projects, quickly grasping complex concepts and delivering a SharePoint-based user interface under a tight deadline.",
    name: "Richard Dominguez",
    role: "Senior Enterprise Applications Administrator, Jackson Walker LLP",
  },
  {
    quote:
      "She jumped in on a project for the Accounting group and not only did she create what we needed but she also updated what had been created the prior year by someone else.",
    name: "Donna (Clark) MacDonald",
    role: "Winstead PC",
  },
  {
    quote: "Give her a problem to solve, describe what you are looking for, and turn her loose.",
    name: "John Barney",
    role: "Director of IT Innovation",
  },
  {
    quote:
      "Amy participated on several highly visible, successful projects that have made a positive impact for the firm.",
    name: "Lisa Reznicek",
    role: "IT Portfolio Manager",
  },
  {
    quote:
      "I found her to be an extremely hard-working professional with a positive, can-do attitude.",
    name: "Lori Lamkins",
    role: "Senior IT Program / Project Manager",
  },
];

const initials = (name: string) =>
  name.replace(/\(.*?\)/g, "").split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("");

const useActiveSection = () => {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const els = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return active;
};

type Theme = "dark" | "light";

const readTheme = (): Theme => {
  try {
    return localStorage.getItem("amy-theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
};

const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(readTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("amy-theme", theme);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }, [theme]);
  return [theme, setTheme] as const;
};

const Eyebrow = ({ children }: { children: string }) => (
  <p className="am-eyebrow">
    <span className="am-dot" aria-hidden="true" />
    {children}
  </p>
);

const Index = () => {
  const active = useActiveSection();
  const [theme, setTheme] = useTheme();

  return (
    <div className="am">
      <header className="am-top">
        <a href="#home" className="am-logo"><img src={logo} alt="Amy Builds" /></a>
        <div className="am-top-right">
          <div className="am-theme" role="group" aria-label="Color theme">
            <button type="button" aria-label="Night mode" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>
              <FiMoon aria-hidden="true" />
            </button>
            <button type="button" aria-label="Day mode" aria-pressed={theme === "light"} onClick={() => setTheme("light")}>
              <FiSun aria-hidden="true" />
            </button>
          </div>
          <a href={BOOKING_URL} className="am-btn am-btn-sm am-btn-ghost" target="_blank" rel="noreferrer">
            <FiCalendar aria-hidden="true" /> Book a call
          </a>
        </div>
      </header>

      <nav className="am-rail" aria-label="Page sections">
        {navLinks.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "is-active" : undefined}
            aria-label={label}
            aria-current={active === id ? "true" : undefined}
          >
            <Icon aria-hidden="true" />
            <span className="am-tip">{label}</span>
          </a>
        ))}
      </nav>

      <div className="am-layout">
        <aside className="am-card-col">
          <div className="am-card">
            <img className="am-photo" src={heroPhoto} alt="Amy Patterson" />
            <h2 className="am-name">Amy Patterson</h2>
            <p className="am-bio">
              Senior .NET, React &amp; SQL developer with 20+ years of experience. I keep
              business software running, secure and up to date.
            </p>
            <div className="am-social">
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href={`mailto:${EMAIL}`} aria-label="Email"><FiMail /></a>
              <a href={RESUME_URL} target="_blank" rel="noreferrer" aria-label="Résumé"><FiFileText /></a>
            </div>
            <a href={BOOKING_URL} className="am-btn am-btn-block" target="_blank" rel="noreferrer">
              Book a free 20-minute call <FiCalendar aria-hidden="true" />
            </a>
            <p className="am-copy">© {new Date().getFullYear()} AMY BUILDS DEV. All rights reserved.</p>
          </div>
        </aside>

        <main className="am-main">
          <section id="home" className="am-section am-hero">
            <Eyebrow>Hi, I'm Amy</Eyebrow>
            <h1>
              I keep your business software <span>running, secure</span> and up to date.
            </h1>
            <p className="am-lead">
              20+ years building and supporting the apps companies depend on, including at
              major Texas law firms. I fix what's broken, upgrade what's outdated, and stay
              on so it doesn't happen again.
            </p>
            <div className="am-cta-row">
              <a href={BOOKING_URL} className="am-btn" target="_blank" rel="noreferrer">
                Book a free 20-minute call
              </a>
              <a href="#services" className="am-link">See services →</a>
            </div>
            <div className="am-alert">
              <strong>Running .NET 8 or .NET 9?</strong> Both reached end of support on
              November 10, 2026 and no longer get security patches.{" "}
              <a href={BOOKING_URL} target="_blank" rel="noreferrer">Get an upgrade Health Check →</a>
            </div>
          </section>

          <section id="about" className="am-section">
            <Eyebrow>About me</Eyebrow>
            <h2>From late-night study to <span>20 years</span> of enterprise work</h2>
            <p>
              I started in technology as a single mom, studying late at night after my sons
              fell asleep. I wanted a career that could support my family, and I wasn't going
              to let a tough start stop me.
            </p>
            <p>
              Since then I've built and supported enterprise systems in .NET, SQL Server and
              SharePoint, including at major Texas law firms, and I now help small and
              mid-size businesses keep their software healthy.
            </p>
            <p>
              One teacher taught me resilience, another taught me clarity. I bring both to
              every client: I stick with hard problems, and I explain things in plain English.
            </p>
          </section>

          <section id="services" className="am-section">
            <Eyebrow>Services</Eyebrow>
            <h2>How I can <span>help</span></h2>
            <div className="am-grid3">
              {offers.map((o) => (
                <div key={o.name} className={`am-panel${o.featured ? " am-featured" : ""}`}>
                  {o.featured && <span className="am-badge">Most popular</span>}
                  <h3>{o.name}</h3>
                  <p className="am-price">{o.price}</p>
                  <p>{o.pitch}</p>
                  <ul className="am-checks">
                    {o.points.map((p) => (
                      <li key={p}><FiCheck aria-hidden="true" />{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="skills" className="am-section">
            <Eyebrow>My tech stack</Eyebrow>
            <h2>The technologies I <span>work with</span></h2>
            <div className="am-grid2">
              {skillGroups.map((g) => (
                <div key={g.title} className="am-panel">
                  <h3>{g.title}</h3>
                  <div className="am-tags">
                    {g.items.map((i) => <span key={i}>{i}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="portfolio" className="am-section">
            <Eyebrow>My portfolio</Eyebrow>
            <h2>Real customer websites, <span>real results</span></h2>
            <div className="am-grid2">
              {projects.map((p) => (
                <div key={p.name} className="am-panel am-project">
                  <img src={p.img} alt={`${p.name} website`} loading="lazy" />
                  <div className="am-project-body">
                    <span className="am-tag">{p.tag}</span>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="testimonials" className="am-section">
            <Eyebrow>Testimonials</Eyebrow>
            <h2>What people I've worked with <span>say</span></h2>
            <div className="am-grid2">
              {testimonials.map((t) => (
                <figure key={t.name} className="am-panel am-quote">
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <span className="am-avatar" aria-hidden="true">{initials(t.name)}</span>
                    <span>
                      <strong>{t.name}</strong>
                      <small>{t.role}</small>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section id="contact" className="am-section">
            <Eyebrow>Contact me</Eyebrow>
            <h2>Have a project in mind? <span>Let's talk.</span></h2>
            <p>
              Tell me what's going on. You'll get a straight answer about what it takes to fix
              it, even if the answer is that you don't need me.
            </p>
            <div className="am-cta-row">
              <a href={BOOKING_URL} className="am-btn" target="_blank" rel="noreferrer">
                Book a free 20-minute call
              </a>
              <a href={`mailto:${EMAIL}`} className="am-link">{EMAIL}</a>
            </div>
            <div className="am-panel am-form">
              <iframe title="Contact form" src={JOTFORM_URL} loading="lazy" />
            </div>
          </section>

          <footer className="am-footer">
            © {new Date().getFullYear()} Amy Builds Dev · Texas-based, working with clients anywhere.
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Index;
