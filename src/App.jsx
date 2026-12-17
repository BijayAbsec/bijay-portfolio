import React, { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  BrainCircuit,
  Database,
  Cloud,
  Server,
  BriefcaseBusiness,
  GraduationCap,
  Download,
  Sparkles,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

const profile = {
  name: "Bijay Behera",
  role: "Senior .NET Developer",
  subtitle: "AI Engineer",
  email: "bijaybehera29@gmail.com",
  github: "https://github.com/BijayAbsec",
  linkedin: "https://www.linkedin.com/in/bijay-kumar-behera-9107ab20/",
  experience: "10+",
  location: "India · Open to remote opportunities",
};

const skills = [
  {
    title: "Backend development",
    icon: Server,
    items: [
      "C#",
      ".NET / ASP.NET Core",
      ".NET Web API",
      "MVC",
      "REST APIs",
      "Dependency Injection",
    ],
  },
  {
    title: "Frontend development",
    icon: Code2,
    items: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive UI"],
  },
  {
    title: "Data & integration",
    icon: Database,
    items: [
      "SQL Server",
      "T-SQL",
      "LINQ",
      "Entity Framework Core",
      "IQueryable",
    ],
  },
  {
    title: "AI & intelligent apps",
    icon: BrainCircuit,
    items: [
      "LLM integration",
      "Ollama",
      "RAG fundamentals",
      "Prompt engineering",
      "AI-assisted development",
    ],
  },
  {
    title: "Tools & delivery",
    icon: Cloud,
    items: ["Git", "GitHub", "Visual Studio", "Postman", "Agile / Scrum"],
  },
];

const projects = [
  {
    number: "01",
    name: "Talentra",
    type: "AI INTERVIEW PLATFORM",
    description:
      "An AI-powered interview platform concept combining candidate assessment workflows, resume analysis, and video interview experiences.",
    stack: ["React", ".NET 10", "Ollama", "LiveKit"],
    outcome:
      "Showcases full-stack product thinking and practical AI integration.",
    accent: "violet",
  },
  {
    number: "02",
    name: "Healthcare Management System",
    type: "HEALTHCARE APPLICATION",
    description:
      "A healthcare application concept focused on organizing patient and visit workflows through clean APIs and structured data access.",
    stack: ["C#", "ASP.NET Core Web API", "SQL Server", "REST API"],
    outcome:
      "Demonstrates API design, layered architecture, and relational data skills.",
    accent: "cyan",
  },
  {
    number: "03",
    name: "AI Customer Support Chatbot",
    type: "GENERATIVE AI APPLICATION",
    description:
      "A website support assistant concept designed to answer customer questions using a local language model and application knowledge.",
    stack: ["React", ".NET 10", "Ollama", "SQL Server"],
    outcome: "Highlights local AI integration and customer-support automation.",
    accent: "orange",
  },
  {
    number: "04",
    name: "AI-Powered Chatbot",
    type: "CONVERSATIONAL AI",
    description:
      "Answers user questions through an intelligent chat interface.",
    stack: ["React", ".NET 10", "Ollama"],
    outcome: "Conversational AI integration.",
    accent: "orange",
  },
  {
    number: "05",
    name: "RAG-Based Document Assistant",
    type: "DOCUMENT INTELLIGENCE",
    description:
      "Answers questions using information retrieved from uploaded documents.",
    stack: ["C#", ".NET API", "Ollama", "RAG"],
    outcome: "Document search and context-grounded answers.",
    accent: "violet",
  },
  {
    number: "06",
    name: "AI Product Recommendation Engine",
    type: "AI RECOMMENDATION",
    description: "Suggests relevant products based on user preferences.",
    stack: ["React", ".NET API", "SQL Server", "LLM"],
    outcome: "Personalized product recommendations.",
    accent: "cyan",
  },
  {
    number: "07",
    name: "AI Customer Support Agent",
    type: "AGENTIC AI",
    description:
      "Helps customers and uses approved tools to complete support tasks.",
    stack: ["React", ".NET", "Ollama", "Tool Calling"],
    outcome: "AI-powered business workflow automation.",
    accent: "orange",
  },
  {
    number: "08",
    name: "Enterprise Multi-Agent Application",
    type: "MULTI-AGENT AI",
    description:
      "Multiple specialized AI agents collaborate to complete business tasks.",
    stack: ["C#", ".NET API", "Ollama", "AI Agents"],
    outcome: "Agent orchestration and task delegation.",
    accent: "violet",
  },
];

const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Contact",
];

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const goTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">
            B<span>.</span>
          </span>
          <span>{profile.name}</span>
        </a>
        <button
          className="mobile-menu"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => (
            <button key={item} onClick={() => goTo(item)}>
              {item}
            </button>
          ))}
          <a className="nav-cta" href="/resume.pdf" download>
            Resume <Download size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse" /> OPEN TO REMOTE OPPORTUNITIES
            </div>
            <p className="hero-kicker">
              HELLO, I'M {profile.name.toUpperCase()}
            </p>
            <h1>
              Building reliable software.
              <br />
              <span>Making AI practical.</span>
            </h1>
            <p className="hero-description">
              I'm a {profile.role} and {profile.subtitle}, focused on building
              scalable web applications, clean APIs, and useful AI-powered
              experiences with modern .NET technologies.
            </p>
            <div className="hero-actions">
              <button
                className="button button-primary"
                onClick={() => goTo("Projects")}
              >
                Explore my work <ArrowUpRight size={17} />
              </button>
              <button
                className="button button-secondary"
                onClick={() => goTo("Contact")}
              >
                Let's connect <ArrowRight size={17} />
              </button>
            </div>
            <div className="hero-meta">
              <span>
                <Code2 size={15} /> C# · .NET · React
              </span>
              <span>
                <BrainCircuit size={15} /> AI & LLM integration
              </span>
              <span>
                <span className="tiny-dot" /> {profile.location}
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="profile-card">
              <div className="profile-image">
                <img
                  className="headshot"
                  src="/profile.jpg"
                  alt="Bijay Behera"
                />
              </div>
              <div className="profile-card-bottom">
                <div>
                  <strong>{profile.name}</strong>
                  <span>
                    {profile.role} · {profile.subtitle}
                  </span>
                </div>
                <span className="profile-status">
                  <span /> Available
                </span>
              </div>
            </div>
            <div className="floating-chip chip-code">
              <Code2 size={16} /> .NET
            </div>
            <div className="floating-chip chip-ai">
              <Sparkles size={16} /> AI solutions
            </div>
            <div className="floating-chip chip-years">
              <strong>{profile.experience}</strong>
              <span>years experience</span>
            </div>
          </div>
          <button className="scroll-cue" onClick={() => goTo("About")}>
            <ArrowDown size={15} /> SCROLL TO EXPLORE
          </button>
        </section>

        <section className="stats-strip section-wrap">
          <div>
            <strong>{profile.experience}</strong>
            <span>Years in software development</span>
          </div>
          <div>
            <strong>Full-stack</strong>
            <span>Backend + frontend engineering</span>
          </div>
          <div>
            <strong>AI-ready</strong>
            <span>LLM and local AI exploration</span>
          </div>
          <div>
            <strong>Healthcare</strong>
            <span>Domain experience</span>
          </div>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading
            eyebrow="01 / ABOUT ME"
            title="Engineering with purpose."
            text="A practical approach to solving business problems through dependable software and thoughtful engineering."
          />
          <div className="about-grid">
            <div className="about-main glass-card">
              <span className="card-icon">
                <BriefcaseBusiness size={20} />
              </span>
              <h3>From business needs to working software.</h3>
              <p>
                I am a software developer with 10+ years of experience building
                and maintaining business applications. My core strengths are C#,
                ASP.NET, .NET Web API, SQL Server, and application architecture.
              </p>
              <p>
                I'm expanding my full-stack capabilities with React and
                exploring how local LLMs, retrieval-augmented generation, and
                AI-assisted workflows can make applications more useful.
              </p>
              <div className="about-tags">
                <span>Maintainable code</span>
                <span>API-first design</span>
                <span>Continuous learning</span>
              </div>
            </div>
            <div className="about-side">
              <div className="mini-card glass-card">
                <GraduationCap size={21} />
                <div>
                  <strong>Learning mindset</strong>
                  <span>Modern .NET, React, and AI engineering</span>
                </div>
              </div>
              <div className="mini-card glass-card">
                <BrainCircuit size={21} />
                <div>
                  <strong>AI-focused growth</strong>
                  <span>Building practical AI-enabled applications</span>
                </div>
              </div>
              <div className="mini-card glass-card">
                <Cloud size={21} />
                <div>
                  <strong>Remote collaboration</strong>
                  <span>Comfortable working with distributed teams</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="skills">
          <SectionHeading
            eyebrow="02 / TOOLKIT"
            title="Technologies I work with."
            text="A growing toolkit across backend engineering, frontend development, data, and AI."
          />
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <article className="skill-card glass-card" key={title}>
                <div className="skill-title">
                  <span className="card-icon">
                    <Icon size={19} />
                  </span>
                  <h3>{title}</h3>
                </div>
                <div className="skill-pills">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="projects">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Projects & practical builds."
            text="Selected application work and portfolio projects. Project descriptions should be updated to reflect the exact features you have completed."
          />
          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card glass-card ${project.accent}`}
                key={project.number}
              >
                <div className="project-top">
                  <span className="project-number">
                    {project.number} / PROJECT
                  </span>
                  <span className="project-symbol">
                    <Sparkles size={19} />
                  </span>
                </div>
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-stack">
                  {project.stack.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-outcome">
                  <CheckCircle2 size={16} />
                  <span>{project.outcome}</span>
                </div>
                <a
                  className="project-link"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View code on GitHub <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHeading
            eyebrow="04 / EXPERIENCE"
            title="Experience that builds confidence."
            text="My professional journey across enterprise software development, healthcare technology, and modern application engineering."
          />

          <div className="timeline">
            <div className="timeline-line" />

            {/* Embrace */}
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div className="timeline-content glass-card">
                <div className="timeline-heading">
                  <div>
                    <span className="eyebrow">MOST RECENT EXPERIENCE</span>
                    <h3>Senior .NET Developer</h3>
                    <p className="company">Embrace · EPD</p>
                  </div>
                  <span className="timeline-date">Mar 2023 – Jun 2026</span>
                </div>

                <p>
                  Contributed to healthcare application development, enterprise
                  workflows, API integration, and database operations.
                </p>

                <h4>Key Projects</h4>
                <ul className="experience-list">
                  <li>EPD – Healthcare application</li>
                  <li>Coding – Healthcare application</li>
                  <li>Patient Care Board – Healthcare workflow</li>
                </ul>

                <div className="project-stack">
                  <span>C#</span>
                  <span>.NET</span>
                  <span>ASP.NET</span>
                  <span>SQL Server</span>
                  <span>REST APIs</span>
                </div>
              </div>
            </div>

            {/* Absec */}
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div className="timeline-content glass-card">
                <div className="timeline-heading">
                  <div>
                    <span className="eyebrow">PREVIOUS EXPERIENCE</span>
                    <h3>Senior Solution Developer</h3>
                    <p className="company">Absec · Malaysia</p>
                  </div>
                  <span className="timeline-date">Apr 2019 – Jun 2022</span>
                </div>

                <p>
                  Worked on software solutions across payment processing,
                  industrial applications, e-commerce, and claims management.
                </p>

                <h4>Key Projects</h4>
                <ul className="experience-list">
                  <li>Sparkle – Facility Payments</li>
                  <li>GPT – Industrial and Medical Gas</li>
                  <li>Saracom – E-commerce</li>
                  <li>e-Claim – Mobile and Web Application</li>
                </ul>

                <div className="project-stack">
                  <span>Software Development</span>
                  <span>Web Applications</span>
                  <span>API Integration</span>
                </div>
              </div>
            </div>

            {/* Zen Business Solutions */}
            <div className="timeline-item">
              <span className="timeline-dot" />
              <div className="timeline-content glass-card">
                <div className="timeline-heading">
                  <div>
                    <span className="eyebrow">EARLIER EXPERIENCE</span>
                    <h3>Senior Solution Developer</h3>
                    <p className="company">Zen Business Solutions · Malaysia</p>
                  </div>
                  <span className="timeline-date">Mar 2015 – Mar 2019</span>
                </div>

                <p>
                  Worked on enterprise software solutions involving
                  manufacturing floor operations and marine insurance.
                </p>

                <h4>Key Projects</h4>
                <ul className="experience-list">
                  <li>Floor System – Hartalega Manufacturing</li>
                  <li>Marine Insurance – Insurance Management Solution</li>
                </ul>

                <div className="project-stack">
                  <span>Enterprise Applications</span>
                  <span>Manufacturing</span>
                  <span>Insurance Domain</span>
                </div>
              </div>
            </div>
          </div>

          <div className="experience-note">
            <span className="note-icon">
              <GraduationCap size={18} />
            </span>
            <p>
              <strong>Professional journey:</strong>
              Experience across enterprise software development, healthcare
              applications, backend engineering, REST APIs, and modern
              AI-powered solutions.
            </p>
          </div>
        </section>

        <section
          className="contact-section section-wrap section-block"
          id="contact"
        >
          <div className="contact-panel">
            <div className="contact-glow" />
            <span className="eyebrow">05 / GET IN TOUCH</span>
            <h2>
              Have a challenge
              <br />
              <span>worth solving?</span>
            </h2>
            <p>
              I'm interested in Senior .NET Developer and AI engineering
              opportunities, especially teams building useful products and
              modernizing applications.
            </p>
            <div className="contact-actions">
              <button className="button button-primary" onClick={copyEmail}>
                <Mail size={17} />{" "}
                {copied ? "Email copied!" : "Copy email address"}
              </button>
              <a
                className="button button-secondary"
                href={`mailto:${profile.email}`}
              >
                Send an email <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub <ExternalLink size={13} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn <ExternalLink size={13} />
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={17} /> Email
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">
            B<span>.</span>
          </span>
          <span>{profile.name}</span>
        </a>
        <span>
          © {new Date().getFullYear()} {profile.name}. Built with React.
        </span>
        <button onClick={() => goTo("Home")}>Back to top ↑</button>
      </footer>
    </div>
  );
}

export default App;
