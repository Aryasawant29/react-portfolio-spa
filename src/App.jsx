import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
} from "react-router-dom";
import "./App.css";

const STUDENT_INFO = {
  name: "Arya Sawant",
  brand: "PortFolio",
  role: "MCA Student & Software Developer",
  email: "aryasawant2792@gmail.com",
  location: "India",
  github: "github.com/Aryasawant29",
  linkedin: "linkedin.com/in/Aryasawant",
};

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand">
          <span className="brand-dot" />
          {STUDENT_INFO.brand}
          <span className="brand-slash">/</span>
        </Link>

        <nav className="nav-links" aria-label="Main Navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/skills">Skills</NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}

function Home() {
  return (
    <section className="page home-grid">
      <div className="hero-left">
        <div className="status-pill">
          <span className="pulse-dot" />
          Available for Internships &amp; Collaborations
        </div>

        <h1>
          Building practical software from{" "}
          <span className="gradient-text">web apps to smart hardware.</span>
        </h1>

        <p className="hero-desc">
          Hi, I&apos;m <strong>{STUDENT_INFO.name}</strong> — an{" "}
          {STUDENT_INFO.role}. I build full-stack web applications, API-driven
          automation workflows, and computer-vision-powered IoT systems.
        </p>

        <div className="cta-row">
          <Link to="/projects" className="btn btn-primary">
            Explore My Projects &rarr;
          </Link>
          <Link to="/about" className="btn btn-outline">
            More About Me
          </Link>
        </div>

        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-num">04</span>
            <span className="stat-label">Completed Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-num">API + IoT</span>
            <span className="stat-label">Core Build Domains</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-num">MCA</span>
            <span className="stat-label">Postgraduate Track</span>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <div className="code-window">
          <div className="window-header">
            <span className="win-dot red" />
            <span className="win-dot yellow" />
            <span className="win-dot green" />
            <span className="win-title">developer.config.js</span>
          </div>
          <pre className="code-body">
            <code>{`const developer = {
  name: "${STUDENT_INFO.name}",
  program: "Master of Computer Applications",
  keyProjects: [
    "Admission Enquiry System (WhatsApp API)",
    "Object Detection RC Bluetooth Car",
    "MGX Car Rentals Web Platform"
  ],
  stack: ["ReactJS", "Python", "Java", "SQL", "APIs"],
  openToCollaborate: true
};

export default developer;`}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="page">
      <div className="section-header">
        <span className="eyebrow">01 / BACKGROUND</span>
        <h2>About Me</h2>
        <p>
          Academic background, technical interests, and the real-world systems I
          enjoy building.
        </p>
      </div>

      <div className="bento-about">
        <article className="bento-card span-2">
          <h3>My Journey</h3>
          <p>
            I am currently pursuing a{" "}
            <strong>Master of Computer Applications (MCA)</strong>. My project
            experience spans both software automation and embedded hardware—from
            building an{" "}
            <strong>
              Admission Enquiry Management System powered by the WhatsApp API
            </strong>{" "}
            to developing an{" "}
            <strong>Object Detection Remote-Controlled Bluetooth Car</strong>.
          </p>
          <p className="mt-1">
            I enjoy connecting real-world interfaces—whether messaging APIs,
            camera feeds, or responsive web dashboards—with clean, reliable
            application logic.
          </p>
        </article>

        <article className="bento-card">
          <span className="card-badge">Education</span>
          <h3>MCA Degree</h3>
          <p className="muted-meta">2026 &ndash; 2028 • Computer Applications</p>
          <p>
            Focusing on Web Technologies, Advanced Java, Software Project
            Management, and Database Management Systems.
          </p>
        </article>

        <article className="bento-card">
          <span className="card-badge">Career Focus</span>
          <h3>Full-Stack &amp; Applied Tech</h3>
          <p className="muted-meta">Web Systems, APIs &amp; Automation</p>
          <p>
            Aiming to build scalable web applications and intelligent software
            solutions that solve everyday operational problems.
          </p>
        </article>

        <article className="bento-card span-2">
          <span className="card-badge">Workflow</span>
          <h3>How I Approach Building</h3>
          <div className="workflow-steps">
            <div>
              <strong>1. Problem-First Design</strong>
              <p>Identify real user workflows before choosing tools or APIs.</p>
            </div>
            <div>
              <strong>2. System Integration</strong>
              <p>Connect frontends, APIs, databases, and hardware reliably.</p>
            </div>
            <div>
              <strong>3. Clean Interfaces</strong>
              <p>Keep dashboards and controls intuitive and responsive.</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Skills() {
  const [filter, setFilter] = useState("All");

  const skillList = [
    {
      name: "ReactJS & Modern Web",
      category: "Frontend",
      level: "Intermediate",
      detail: "Component-based SPAs, React Router, HTML5, CSS3, and ES6+ JS.",
    },
    {
      name: "WhatsApp API & Webhooks",
      category: "Backend & APIs",
      level: "Applied",
      detail: "Automated messaging workflows, enquiry routing, and REST APIs.",
    },
    {
      name: "Python & Computer Vision",
      category: "IoT & Vision",
      level: "Intermediate",
      detail: "Real-time object detection pipelines and camera frame processing.",
    },
    {
      name: "Bluetooth & Embedded Control",
      category: "IoT & Vision",
      level: "Applied",
      detail: "Wireless serial communication, motor driver control, and RC systems.",
    },
    {
      name: "Java & OOP",
      category: "Backend & APIs",
      level: "Intermediate",
      detail: "Object-oriented design, data structures, and backend logic.",
    },
    {
      name: "SQL & DBMS",
      category: "Backend & APIs",
      level: "Intermediate",
      detail: "Relational schema design, lead/enquiry storage, and structured queries.",
    },
  ];

  const categories = ["All", "Frontend", "Backend & APIs", "IoT & Vision"];
  const visibleSkills =
    filter === "All"
      ? skillList
      : skillList.filter((skill) => skill.category === filter);

  return (
    <section className="page">
      <div className="section-header">
        <span className="eyebrow">02 / TECH STACK</span>
        <h2>Skills &amp; Technologies</h2>
        <p>Filter by domain to explore the tools and technologies I use.</p>
      </div>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-chip ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        {visibleSkills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-top">
              <span className="skill-cat">{skill.category}</span>
              <span className="skill-level">{skill.level}</span>
            </div>
            <h3>{skill.name}</h3>
            <p>{skill.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [selectedTag, setSelectedTag] = useState("All");

  const projects = [
    {
      title: "Admission Enquiry Management System",
      category: "Web & API",
      summary:
        "Automated student admission enquiry tracking system integrated with the WhatsApp API to capture prospective student queries, send instant responses, and streamline counselor follow-ups.",
      tech: ["WhatsApp API", "Webhooks", "Database", "Admin Dashboard"],
      status: "Featured Project",
    },
    {
      title: "Object Detection RC Bluetooth Car",
      category: "IoT & Vision",
      summary:
        "Wireless remote-controlled robotic car operated via Bluetooth communication and paired with real-time computer vision object detection for obstacle awareness and smart navigation.",
      tech: ["Object Detection", "Python / OpenCV", "Bluetooth", "Microcontroller"],
      status: "Hardware + AI",
    },
    {
      title: "MGX Car Rentals",
      category: "Frontend",
      summary:
        "Responsive Indian car rental web showcase featuring custom MGX branding, structured fleet listings, and clean multi-section navigation.",
      tech: ["HTML5", "CSS3", "Custom Branding", "Responsive UI"],
      status: "Web Project",
    },
    {
      title: "Personal Developer Portfolio (SPA)",
      category: "Frontend",
      summary:
        "Multi-route Single Page Application built with ReactJS and React Router featuring instant client-side navigation, interactive filters, and a dark Bento layout.",
      tech: ["ReactJS", "React Router", "JavaScript", "CSS Grid"],
      status: "Web Tech Lab",
    },
  ];

  const filters = ["All", "Web & API", "IoT & Vision", "Frontend"];
  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((p) => p.category === selectedTag);

  return (
    <section className="page">
      <div className="section-header">
        <span className="eyebrow">03 / SELECTED WORK</span>
        <h2>Projects</h2>
        <p>Real-world applications, API integrations, and hardware builds.</p>
      </div>

      <div className="filter-bar">
        {filters.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`filter-chip ${selectedTag === tag ? "active" : ""}`}
            onClick={() => setSelectedTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-meta">
              <span className="project-cat">{project.category}</span>
              <span className="project-status">{project.status}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className="tech-tags">
              {project.tech.map((t) => (
                <span key={t} className="tech-pill">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(STUDENT_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="page">
      <div className="section-header">
        <span className="eyebrow">04 / CONNECT</span>
        <h2>Get in Touch</h2>
        <p>
          Reach out for project collaborations, internship opportunities, or
          technical discussions.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-info-panel">
          <div className="bento-card">
            <span className="card-badge">Direct Email</span>
            <h3>{STUDENT_INFO.email}</h3>
            <p>Click below to copy my email address directly to your clipboard.</p>
            <button
              type="button"
              className="btn btn-outline mt-1"
              onClick={handleCopyEmail}
            >
              {copied ? "Copied to Clipboard!" : "Copy Email Address"}
            </button>
          </div>

          <div className="bento-card">
            <span className="card-badge">Profiles</span>
            <ul className="contact-links">
              <li>
                <strong>GitHub:</strong> <span>{STUDENT_INFO.github}</span>
              </li>
              <li>
                <strong>LinkedIn:</strong> <span>{STUDENT_INFO.linkedin}</span>
              </li>
              <li>
                <strong>Location:</strong> <span>{STUDENT_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bento-card">
          {submitted ? (
            <div className="success-state">
              <span className="card-badge">Message Sent</span>
              <h3>Thanks for reaching out, {formData.name}!</h3>
              <p>
                Your message has been recorded in this session. I&apos;ll get
                back to you at <strong>{formData.email}</strong>.
              </p>
              <button
                type="button"
                className="btn btn-primary mt-1"
                onClick={() => {
                  setFormData({ name: "", email: "", subject: "", message: "" });
                  setSubmitted(false);
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send a Message</h3>
              <div className="form-row">
                <label>
                  Your Name
                  <input
                    type="text"
                    required
                    placeholder="Alex Sharma"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </label>
                <label>
                  Email Address
                  <input
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </label>
              </div>

              <label>
                Subject
                <input
                  type="text"
                  placeholder="Project Collaboration / Inquiry"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                />
              </label>

              <label>
                Message
                <textarea
                  rows="4"
                  required
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
              </label>

              <button type="submit" className="btn btn-primary">
                Send Message &rarr;
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Navbar />
        <main className="main-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="footer-inner">
            <span>
              &copy; {new Date().getFullYear()} {STUDENT_INFO.name}
            </span>
            <span>Built with ReactJS &amp; React Router</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}