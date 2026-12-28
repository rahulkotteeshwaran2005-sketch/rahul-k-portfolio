import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, Github, Linkedin, Mail, Phone, ArrowUpRight, Code2,
  Download, MapPin, ExternalLink, Sparkles, Terminal, Database,
  BrainCircuit, Globe, BriefcaseBusiness, GraduationCap, ChevronDown
} from "lucide-react";
import "./styles.css";

const EMAIL = "rahulkotteswaran@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/rahulk1128";
// The supplied GitHub URL points to the generic /account route.
// Replace it with your actual public GitHub profile URL before publishing.
const GITHUB = "https://github.com/account";

const skills = [
  { name: "Python", group: "Programming" },
  { name: "SQL", group: "Programming" },
  { name: "JavaScript", group: "Programming" },
  { name: "Django", group: "Backend" },
  { name: "FastAPI", group: "Backend" },
  { name: "HTML & CSS", group: "Frontend" },
  { name: "REST APIs", group: "Backend" },
  { name: "CRUD Operations", group: "Backend" },
  { name: "Pandas", group: "Data & Python" },
  { name: "NumPy", group: "Data & Python" },
  { name: "Matplotlib", group: "Data & Python" },
  { name: "Scikit-learn", group: "Data & Python" },
  { name: "LLM Integration", group: "Generative AI" },
  { name: "Prompt Engineering", group: "Generative AI" },
  { name: "RAG Architecture", group: "Generative AI" },
  { name: "Git & GitHub", group: "Tools" },
  { name: "GitLab", group: "Tools" },
  { name: "Render", group: "Deployment" }
];

const projects = [
  {
    number: "01",
    name: "BloodBank AI",
    type: "AI-powered donor data import & validation",
    description: "An AI-assisted Django application that imports donor records from Excel, maps inconsistent column headers with Google Gemini, validates donor eligibility and detects duplicates before storing records.",
    stack: ["Python", "Django", "Gemini API", "Pandas", "Supabase", "PostgreSQL"],
    icon: <BrainCircuit size={25} />,
    accent: "violet",
    link: "https://bloodbank-ai-rahul-hosur-131226-01.onrender.com"
  },
  {
    number: "02",
    name: "MEILYON",
    type: "Clinic & doctor appointment booking platform",
    description: "A Django-based healthcare platform with dedicated patient, doctor and hospital staff portals, role-based access, patient and appointment CRUD workflows, and walk-in token generation.",
    stack: ["Python", "Django", "SQLite", "HTML", "CSS", "JavaScript"],
    icon: <BriefcaseBusiness size={25} />,
    accent: "pink",
    link: ""
  }
];

const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

function Stars() {
  return <div className="stars" aria-hidden="true">
    {Array.from({ length: 48 }, (_, i) => (
      <i key={i} style={{
        left: `${(i * 37 + 11) % 100}%`,
        top: `${(i * 61 + 7) % 100}%`,
        animationDelay: `${(i % 9) * .43}s`,
        opacity: .2 + ((i * 13) % 7) / 10,
        transform: `scale(${.55 + ((i * 3) % 8) / 10})`
      }} />
    ))}
  </div>;
}

function FloatingComputer() {
  return <motion.div className="computer-scene"
    initial={{ opacity: 0, y: 35, scale: .96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1, delay: .2 }}>
    <div className="scene-orb orb-one" />
    <div className="scene-orb orb-two" />
    <div className="monitor">
      <div className="monitor-glass">
        <div className="monitor-name">Rahul K</div>
        <div className="terminal-lines">
          <p><span>&gt;</span> Full-Stack Developer</p>
          <p><span>&gt;</span> AI Enthusiast</p>
          <p><span>&gt;</span> Problem Solver</p>
        </div>
        <div className="screen-underline" />
      </div>
      <div className="monitor-neck" />
      <div className="monitor-base" />
    </div>
    <div className="desk-hardware">
      <div className="keyboard">
        {Array.from({ length: 48 }, (_, i) => <span key={i} />)}
      </div>
      <div className="mouse" />
    </div>
    <div className="scroll-cue"><ChevronDown size={29} /></div>
  </motion.div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const goTo = (item) => {
    setActive(item);
    setMenuOpen(false);
    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return <div className="app-shell">
    <Stars />
    <header className="topbar">
      <a className="brand" href="#home" onClick={() => setActive("Home")}>Rahul K<span>.</span></a>
      <nav className="desktop-nav">
        {navItems.map(item => <button key={item} className={active === item ? "nav-link active" : "nav-link"} onClick={() => goTo(item)}>{item}</button>)}
      </nav>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>

    <AnimatePresence>
      {menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
        {navItems.map(item => <button key={item} onClick={() => goTo(item)}>{item}<ArrowUpRight size={16}/></button>)}
      </motion.div>}
    </AnimatePresence>

    <main>
      <section className="hero section-wrap" id="home">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
          <div className="eyebrow"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
          <h1>Building digital<br/><span>experiences</span> that matter.</h1>
          <p className="hero-subtitle">I'm <strong>Rahul K</strong>, a Full-Stack Developer focused on Python, modern web applications and practical AI solutions.</p>
          <div className="hero-actions">
            <button className="button-primary" onClick={() => goTo("Projects")}>View My Work <ArrowUpRight size={18}/></button>
            <button className="button-secondary" onClick={() => goTo("Contact")}>Get In Touch</button>
          </div>
          <div className="social-row">
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail/></a>
          </div>
        </motion.div>
        <FloatingComputer />
        <div className="hero-bottom-note"><span>01 / 06</span><span>SCROLL TO EXPLORE</span><span>HOSUR, INDIA</span></div>
      </section>

      <section className="section-wrap about section-block" id="about">
        <div className="section-kicker">A LITTLE INTRODUCTION</div>
        <h2>About <span>Me</span></h2>
        <div className="about-grid">
          <div className="portrait-frame">
            <div className="portrait-glow" />
            <img src="/rahul-profile.png" alt="Portrait of Rahul K" />
            <div className="portrait-caption"><span>RAHUL K</span><span>DEVELOPER / BUILDER</span></div>
          </div>
          <div className="about-content">
            <p className="about-lead">I'm a Python Full-Stack and Generative AI Developer who enjoys turning ideas into useful, reliable applications.</p>
            <p>My work includes Django-based web applications, database-driven workflows, REST APIs and AI-assisted data processing. I enjoy learning by building, solving practical problems and improving the details that make software useful.</p>
            <div className="quick-facts">
              <div><MapPin size={17}/><span>Hosur, Tamil Nadu, India</span></div>
              <div><GraduationCap size={17}/><span>BSc Computer Science</span></div>
              <div><Code2 size={17}/><span>Python · Django · SQL</span></div>
            </div>
            <div className="about-links"><a className="text-link" href={`mailto:${EMAIL}`}>Let's connect <ArrowUpRight size={17}/></a><a className="text-link" href="/Rahul-K-Resume.docx" download>Download resume <Download size={16}/></a></div>
          </div>
        </div>
      </section>

      <section className="section-wrap section-block skills-section" id="skills">
        <div className="section-kicker">TOOLS OF THE TRADE</div>
        <h2>Technical <span>Skills</span></h2>
        <p className="section-intro">Technologies and tools I've used while learning and building applications.</p>
        <div className="skills-grid">
          {skills.map((skill, i) => <motion.div className="skill-chip" key={skill.name} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 6) * .04 }}>
            <span className="skill-icon">{skill.group === "Generative AI" ? <BrainCircuit size={17}/> : skill.group === "Programming" ? <Code2 size={17}/> : skill.group === "Deployment" ? <Globe size={17}/> : <Database size={17}/>}</span>
            <span>{skill.name}</span>
          </motion.div>)}
        </div>
      </section>

      <section className="section-wrap section-block projects-section" id="projects">
        <div className="section-kicker">SELECTED WORK</div>
        <h2>Featured <span>Projects</span></h2>
        <p className="section-intro">A few projects that reflect my interest in backend development, AI integration and real-world workflows.</p>
        <div className="project-grid">
          {projects.map((project, i) => <motion.article className={`project-card ${project.accent}`} key={project.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55, delay: i * .12 }}>
            <div className="project-card-top"><span>PROJECT / {project.number}</span><div className="project-icon">{project.icon}</div></div>
            <div className="project-type">{project.type}</div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="tag-list">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
            {project.link ? <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View live project <ExternalLink size={16}/></a> : <span className="project-link muted-link">Project details available on request</span>}
          </motion.article>)}
        </div>
      </section>

      <section className="section-wrap section-block experience-section" id="experience">
        <div className="section-kicker">MY JOURNEY SO FAR</div>
        <h2>Experience & <span>Education</span></h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker"><BriefcaseBusiness size={18}/></div>
            <div className="timeline-body">
              <span className="timeline-date">DECEMBER 2026</span>
              <h3>Software Development Intern</h3>
              <h4>Fame-hub AI Technologies Private Limited · Hosur</h4>
              <p>Worked on Django-based application features, database integration, backend workflows, debugging and practical development activities with the engineering team.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"><GraduationCap size={18}/></div>
            <div className="timeline-body">
              <span className="timeline-date">2023 — 2026</span>
              <h3>Bachelor of Computer Science</h3>
              <h4>Government Arts & Science College, Hosur</h4>
              <p>CGPA: 6.6 / 10</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-marker"><GraduationCap size={18}/></div>
            <div className="timeline-body">
              <span className="timeline-date">2021 — 2023</span>
              <h3>Higher Secondary Certificate</h3>
              <h4>Maharishi Vidya Mandir, Hosur</h4>
              <p>Percentage: 70%</p>
            </div>
          </div>
        </div>
        <div className="cert-strip"><Sparkles size={19}/><div><strong>Certifications</strong><span>Software Engineer (Intern) · Python (Core) · JavaScript · Problem Solving</span></div></div>
      </section>

      <section className="section-wrap contact-section section-block" id="contact">
        <div className="section-kicker">HAVE A PROJECT IN MIND?</div>
        <h2>Let's build something <span>great.</span></h2>
        <p className="section-intro">I'm open to entry-level opportunities, collaborations and conversations about software development.</p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}<ArrowUpRight size={20}/></a>
        <div className="contact-grid">
          <a href={`mailto:${EMAIL}`}><Mail/><span>Email</span><strong>{EMAIL}</strong></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin/><span>LinkedIn</span><strong>Connect with me</strong></a>
          <a href={GITHUB} target="_blank" rel="noreferrer"><Github/><span>GitHub</span><strong>View profile</strong></a>
          <a href="tel:+918778663397"><Phone/><span>Phone</span><strong>+91 87786 63397</strong></a>
        </div>
      </section>
    </main>

    <footer className="footer">
      <a className="brand" href="#home">Rahul K<span>.</span></a>
      <p>Designed & built with curiosity. © {new Date().getFullYear()} Rahul K</p>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
    </footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
