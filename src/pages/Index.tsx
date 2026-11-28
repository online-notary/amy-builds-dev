// Amy Builds — homepage
// Edit the two constants below before publishing.
const BOOKING_URL = "#contact"; // TODO: replace with your GoHighLevel calendar link
const EMAIL = "hello@amybuilds.dev"; // TODO: replace with your real email address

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

const projects = [
  {
    name: "Food Ease Counseling",
    tag: "Security fix",
    text: "Found and removed a malicious WordPress plugin that was injecting a fake form to trick visitors into handing over sensitive data. Cleaned the live site and closed the hole.",
  },
  {
    name: "Brightness Financial",
    tag: "Rebuild",
    text: "Redesigned and rebuilt the site with Next.js, Tailwind CSS and Supabase for faster load times, better mobile use and cleaner navigation.",
  },
  {
    name: "24 Hour Realty",
    tag: "Website",
    text: "Built and maintain the web presence for a real estate brokerage that promises round-the-clock service.",
  },
  {
    name: "Notary Directory",
    tag: "Web app",
    text: "Designed and built a searchable directory for notary services.",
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
    quote:
      "Give her a problem to solve, describe what you are looking for, and turn her loose.",
    name: "John Barney",
    role: "Director of IT Innovation",
  },
  {
    quote:
      "Amy participated on several highly visible, successful projects that have made a positive impact for the firm.",
    name: "Lisa Reznicek",
    role: "IT Portfolio Manager",
  },
];

const steps = [
  { n: "1", title: "Free 20-minute call", text: "Tell me what's broken, slow or worrying you." },
  { n: "2", title: "Clear plan and price", text: "You get a written scope and a fixed price or monthly rate. No surprises." },
  { n: "3", title: "I fix it and stay on", text: "I do the work, then keep your app healthy month to month." },
];

const Index = () => (
  <div className="ab">
    <header className="ab-nav">
      <div className="ab-wrap ab-nav-inner">
        <a href="#top" className="ab-logo">Amy Builds</a>
        <nav>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href={BOOKING_URL} className="ab-btn ab-btn-sm">Book a call</a>
        </nav>
      </div>
    </header>

    <main id="top">
      <section className="ab-hero">
        <div className="ab-wrap">
          <p className="ab-eyebrow">Senior .NET, React &amp; SQL developer · Texas</p>
          <h1>I keep your business software running, secure and up to date.</h1>
          <p className="ab-lead">
            20+ years building and supporting the apps companies depend on, including
            at major Texas law firms. I fix what's broken, upgrade what's
            outdated, and stay on so it doesn't happen again.
          </p>
          <div className="ab-cta-row">
            <a href={BOOKING_URL} className="ab-btn">Book a free 20-minute call</a>
            <a href="#services" className="ab-link">See services →</a>
          </div>
          <p className="ab-stack">.NET / C# · ASP.NET · React · SQL Server · Supabase · SharePoint</p>
        </div>
      </section>

      <section className="ab-band">
        <div className="ab-wrap">
          <p>
            <strong>Running .NET 8 or .NET 9?</strong> Both reached end of support on
            November 10, 2026 and no longer get security patches.{" "}
            <a href={BOOKING_URL}>Get an upgrade Health Check →</a>
          </p>
        </div>
      </section>

      <section id="services" className="ab-section">
        <div className="ab-wrap">
          <h2>How I can help</h2>
          <div className="ab-grid3">
            {offers.map((o) => (
              <div key={o.name} className={`ab-card${o.featured ? " ab-card-featured" : ""}`}>
                {o.featured && <span className="ab-badge">Most popular</span>}
                <h3>{o.name}</h3>
                <p className="ab-price">{o.price}</p>
                <p>{o.pitch}</p>
                <ul>
                  {o.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-section ab-alt">
        <div className="ab-wrap">
          <h2>What people I've worked with say</h2>
          <div className="ab-grid2">
            {testimonials.map((t) => (
              <figure key={t.name} className="ab-quote">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="ab-section">
        <div className="ab-wrap">
          <h2>Recent client work</h2>
          <div className="ab-grid2">
            {projects.map((p) => (
              <div key={p.name} className="ab-card">
                <span className="ab-tag">{p.tag}</span>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-section ab-alt">
        <div className="ab-wrap">
          <h2>How it works</h2>
          <div className="ab-grid3">
            {steps.map((s) => (
              <div key={s.n} className="ab-step">
                <span className="ab-step-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="ab-section">
        <div className="ab-wrap ab-narrow">
          <h2>About Amy</h2>
          <p>
            I started in technology as a single mom studying late at night after my sons
            fell asleep. I wanted a career that could support my family, and I wasn't
            going to let a tough start stop me.
          </p>
          <p>
            Twenty years later, I've built and supported enterprise systems in .NET, SQL
            Server and SharePoint, including at major Texas law firms, and I now help
            small and mid-size businesses keep their software healthy.
          </p>
          <p>
            One teacher taught me resilience, another taught me clarity. I bring both to
            every client: I stick with hard problems, and I explain things in plain
            English.
          </p>
        </div>
      </section>

      <section id="contact" className="ab-section ab-contact">
        <div className="ab-wrap ab-narrow">
          <h2>Let's talk about your software</h2>
          <p>
            Tell me what's going on. You'll get a straight answer about what it takes to
            fix it, even if the answer is that you don't need me.
          </p>
          <div className="ab-cta-row ab-center">
            <a href={BOOKING_URL} className="ab-btn">Book a free 20-minute call</a>
            <a href={`mailto:${EMAIL}`} className="ab-link">{EMAIL}</a>
          </div>
        </div>
      </section>
    </main>

    <footer className="ab-footer">
      <div className="ab-wrap">© {new Date().getFullYear()} Amy Builds. Texas-based, working with clients anywhere.</div>
    </footer>
  </div>
);

export default Index;
