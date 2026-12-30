
import {
  Code2,
  Code2 as Github,
  BriefcaseBusiness as Linkedin,
  Mail,
  Download,
  ArrowUpRight,
  GraduationCap,
  MapPin,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";

import { useState } from "react";
import "./App.css";
const skills = [
  "Java",
  "JavaScript",
  "React.js",
  "HTML5",
  "CSS3",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Git & GitHub",
  "OOP",
  "Data Structures",
];


const projects = [
  {
    number: "01",
    name: "DPD Agro Fresh",
    category: "Full-Stack Business Website",
    description:
      "Working on a business website for an agricultural export business to present products, services and company information, with backend services, REST APIs and data management.",
    tech: ["Java", "Spring Boot", "SQL", "HTML", "CSS", "JavaScript"],
    link: "https://dpd-agro-fresh.vercel.app/",
    status: "In Progress",
  },
  {
    number: "02",
    name: "Animal Disease Prediction Website",
    category: "Machine Learning Web Application",
    description:
      "Developed a web-based application that uses user-provided symptoms and input data to generate animal disease predictions.",
    tech: ["Python", "Machine Learning", "HTML", "CSS", "JavaScript"],
    link: "https://github.com/SandipGaikwad141",
    status: "Developed",
  },
  {
    number: "03",
    name: "JalRakshak",
    category: "Intelligent Rainwater Harvesting Planner",
    description:
      "Academic project focused on using WebGIS technology to support rainwater-harvesting planning and water-resource management.",
    tech: ["WebGIS"],
    link: "https://github.com/SandipGaikwad141",
    status: "Academic Project",
  },
];


function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="portfolio">
      {/* Navigation */}
      <header className="navbar">
        
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navLinks.map(([label, href]) => (
            <a href={href} key={label} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a
            href="/resume.pdf"
            className="nav-resume"
            target="_blank"
            rel="noreferrer"
          >
            Resume <Download size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="hero-section section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot"></span>
              Open to opportunities
            </div>

            <p className="hero-greeting">Hello, I'm</p>

            <h1>
              Sandip
              <br />
              <span>Gaikwad.</span>
            </h1>

            <h2>Software Developer | Java & Full Stack Enthusiast</h2>

            <p className="hero-description">
              Final-year Information Technology engineering student passionate
              about building practical software solutions and learning
              modern technologies.
            </p>

            <div className="hero-location">
              <MapPin size={17} />
              Maharashtra, India
            </div>

            <div className="hero-actions">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="secondary-button">
                Let's Connect
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/SandipGaikwad141"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={21} />
              </a>
              <a
                href="https://linkedin.com/in/sandip-gaikwad-53246028b"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={21} />
              </a>
              <a href="#contact" aria-label="Email">
                <Mail size={21} />
              </a>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <div className="hero-image-background"></div>
            <img
              src="/profile.jpg"
              alt="Sandip Gaikwad"
              className="profile-image"
            />
            <div className="image-caption">
              <Code2 size={18} />
              <span>Building. Learning. Growing.</span>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <span>01 / ABOUT ME</span>
            <h2>A little about myself.</h2>
          </div>

          <div className="about-content">
            <div className="about-text">
              <h3>Turning ideas into practical solutions.</h3>
              <p>
                I'm Sandip Gaikwad, a final-year B.E. Information Technology
                student at Amrutvahini College of Engineering, Sangamner.
              </p>
              <p>
                I enjoy programming, exploring new technologies and developing
                applications that solve real-world problems. Java is my
                strongest programming language, and I'm interested in backend
                and full-stack development.
              </p>
              <p>
                I'm currently preparing for software development opportunities
                where I can apply my knowledge, improve my skills and grow as
                an engineer.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <span className="stat-number">8.82</span>
                <span className="stat-label">Current CGPA / 10</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">2027</span>
                <span className="stat-label">Graduation Year</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">Java</span>
                <span className="stat-label">Primary Language</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">IT</span>
                <span className="stat-label">Engineering</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <span>02 / MY SKILLS</span>
            <h2>Technologies I work with.</h2>
            <p>Tools and technologies I'm learning and using in my projects.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{skill}</span>
                <Code2 size={18} />
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span>03 / SELECTED WORK</span>
            <h2>Projects I've worked on.</h2>
            <p>
              A selection of projects and ideas from my development journey.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-status">{project.status}</span>
                </div>

                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View Project <ExternalLink size={17} />
                </a>
              </article>
            ))}
          </div>

          <a
            href="https://github.com/SandipGaikwad141"
            target="_blank"
            rel="noreferrer"
            className="github-button"
          >
            <Github size={19} /> More on GitHub
            <ArrowUpRight size={18} />
          </a>
        </section>

        {/* Education */}
        <section className="section education-section" id="education">
          <div className="section-heading">
            <span>04 / EDUCATION</span>
            <h2>My academic journey.</h2>
          </div>

          <div className="education-card">
            <div className="education-icon">
              <GraduationCap size={28} />
            </div>
            <div className="education-info">
              <span className="education-year">2023 – 2027</span>
              <h3>Bachelor of Engineering – Information Technology</h3>
              <p>Amrutvahini College of Engineering, Sangamner</p>
              <span className="education-score">CGPA: 8.82 / 10</span>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <span>05 / CONTACT</span>
            <h2>Let's build something together.</h2>
            <p>
              I'm looking forward to connecting with recruiters, developers
              and people working on interesting ideas.
            </p>
          </div>

          <div className="contact-card">
            <div>
              <span className="contact-label">HAVE AN OPPORTUNITY?</span>
              <h3>Let's start a conversation.</h3>
              <p>
                Feel free to reach out for software development opportunities
                and professional connections.
              </p>
            </div>

            <a
              href="mailto:YOUR_EMAIL@gmail.com"
              className="primary-button"
            >
              <Mail size={18} /> Email Me
            </a>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/SandipGaikwad141"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={19} /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/sandip-gaikwad-53246028b"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={19} /> LinkedIn
            </a>
            <a href="mailto:YOUR_EMAIL@gmail.com">
              <Mail size={19} /> Email
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="brand">
          Sandip<span>.</span>
        </a>
        <p>Designed & built by Sandip Gaikwad · © 2026</p>
        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
