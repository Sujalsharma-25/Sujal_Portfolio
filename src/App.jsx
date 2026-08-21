
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Download, Github, Linkedin, Mail, MapPin,
  Menu, X, Code2, Database, Server, Sparkles, ExternalLink
} from "lucide-react";

const skills = [
  { title: "Frontend", icon: Code2, items: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"] },
  { title: "Backend", icon: Server, items: ["Java", "Spring Boot", "REST APIs"] },
  { title: "Database", icon: Database, items: ["MySQL", "SQL"] },
  { title: "Tools", icon: Sparkles, items: ["Git", "GitHub", "VS Code"] }
];

const projects = [
  {
    number: "01",
    title: "FitFreak",
    type: "Fitness Web Platform",
    description: "A responsive fitness-focused web experience with a modern UI, reusable components and a roadmap toward BMI, calorie, water and workout features.",
    tech: ["React.js", "JavaScript", "HTML", "CSS"],
    github: "https://github.com/Sujalsharma-25",
    live: "#"
  },
  // {
  //   number: "02",
  //   title: "Developer Portfolio",
  //   type: "Personal Website",
  //   description: "A responsive developer portfolio with animated sections, reusable React components and mobile-first styling.",
  //   tech: ["React.js", "CSS", "Framer Motion"],
  //   github: "https://github.com/Sujalsharma-25",
  //   live: "#"
  // },
  // {
  //   number: "03",
  //   title: "Project Three",
  //   type: "Demo Project",
  //   description: "Replace this card with your next full-stack project. Add a strong problem statement, the solution, your stack and measurable results.",
  //   tech: ["React", "Spring Boot", "MySQL"],
  //   github: "#",
  //   live: "#"
  // }
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
};

function App() {
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormStatus("Sending...");

    const form = e.currentTarget;

    const formData = new FormData(form);

    formData.append(
      "access_key",
      "4c2a1fc5-742d-4a95-b3a4-1680ec6debae"
    );

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setFormStatus("Message sent successfully!");
        form.reset();
      } else {
        setFormStatus("Something went wrong. Please try again.");
      }
    } catch (error) {
      setFormStatus("Something went wrong. Please try again.");
    }
  };


  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

useEffect(() => {
  const handleScroll = () => {
    const sections = document.querySelectorAll("section[id]");
    const scrollPosition = window.scrollY + 180;

    let currentSection = "home";

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentSection = section.id;
      }
    });

    setActiveSection(currentSection);
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">S</span>
          <span>Sujal<span>.</span></span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "About", "Skills", "Projects", "Experience"].map((item) => {
  const sectionId = item.toLowerCase();

  return (
    <a
      key={item}
      href={`#${sectionId}`}
      onClick={closeMenu}
      className={activeSection === sectionId ? "active" : ""}
    >
      {item}
    </a>
  );
})}
        </nav>

        <a className="nav-cta" href="#contact">Let's Connect <ArrowUpRight size={16} /></a>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section id="home" className="hero section">
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.div variants={fadeUp} className="eyebrow"><span /> Available for opportunities</motion.div>
            <motion.h1 variants={fadeUp}>Building digital products that <em>feel</em> as good as they work.</motion.h1>
            <motion.p variants={fadeUp}>
              I'm <strong>Sujal Sharma</strong>, a Full Stack Developer focused on React.js,
              Java and Spring Boot. I build clean, responsive interfaces and practical backend systems.
            </motion.p>
            <motion.div variants={fadeUp} className="hero-actions">
              <a className="button button-primary" href="#projects">View my work <ArrowUpRight size={18} /></a>
              <a className="button button-ghost" href="/resume.pdf" target="_blank" rel="noreferrer">View Resume</a>
            </motion.div>
            <motion.div variants={fadeUp} className="hero-meta">
              <span><MapPin size={15} /> India</span>
              <span className="dot" />
              <span>React.js · Java · Spring Boot</span>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-card"
            initial={{ opacity: 0, scale: .94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: .9, delay: .2 }}
          >
            <div className="terminal-top"><span /><span /><span /><small>~/sujal/portfolio</small></div>
            <div className="terminal-body">
              <p><i>const</i> developer = {"{"}</p>
              <p className="indent"><b>name:</b> <span>"Sujal Sharma"</span>,</p>
              <p className="indent"><b>role:</b> <span>"Full Stack Developer"</span>,</p>
              <p className="indent"><b>frontend:</b> [<span>"React"</span>, <span>"JS"</span>],</p>
              <p className="indent"><b>backend:</b> [<span>"Java"</span>, <span>"Spring Boot"</span>],</p>
              <p className="indent"><b>mindset:</b> <span>"Build. Learn. Improve."</span></p>
              <p>{"};"}</p>
              <div className="terminal-line"><span className="cursor" /></div>
            </div>
            <div className="float-badge badge-one">React.js</div>
            <div className="float-badge badge-two">Java</div>
          </motion.div>
        </section>

        <section id="about" className="section split-section">
          <motion.div className="section-label" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <span>01</span> About
          </motion.div>
          <motion.div className="section-content" initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={fadeUp}>
            <h2>I care about the details <span>behind the screen.</span></h2>
            <p>
              I'm a BCA student and aspiring Full Stack Developer who enjoys turning ideas into
              responsive, usable web applications. My current stack combines React.js on the
              frontend with Java and Spring Boot on the backend.
            </p>
            <p>
              I like clean UI, reusable components, sensible project structure and learning by
              building real things instead of collecting tutorials.
            </p>
            <div className="stats">
              <div><strong>2027</strong><span>Graduation</span></div>
              <div><strong>1</strong><span>Projects</span></div>
              <div><strong>1</strong><span>Internship</span></div>
            </div>
          </motion.div>
        </section>

        <section id="skills" className="section">
          <motion.div className="section-heading" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <div className="section-label"><span>02</span> Skills</div>
            <h2>Technologies I <span>build with.</span></h2>
          </motion.div>
          <div className="skills-grid">
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <motion.article
                  className="skill-card"
                  key={skill.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: .55, delay: i * .08 }}
                  whileHover={{ y: -6 }}
                >
                  <div className="skill-icon"><Icon size={21} /></div>
                  <h3>{skill.title}</h3>
                  <div className="chips">{skill.items.map(x => <span key={x}>{x}</span>)}</div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <motion.div className="section-heading project-heading" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <div>
              <div className="section-label"><span>03</span> Selected work</div>
              <h2>Things I've <span>built.</span></h2>
            </div>
            {/* <p>Replace the demo content below with your real projects. Keep descriptions focused on what you actually built.</p> */}
          </motion.div>

          <div className="projects">
            {projects.map((project, i) => (
              <motion.article
                className="project-card"
                key={project.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .15 }}
                transition={{ duration: .6, delay: i * .1 }}
              >
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="chips">{project.tech.map(t => <span key={t}>{t}</span>)}</div>
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
                  <a href={project.live}><ExternalLink size={17} /> Live</a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="section split-section experience-section">
          <motion.div className="section-label" initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <span>04</span> Experience
          </motion.div>
          <motion.div className="section-content" initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={fadeUp}>
            <div className="timeline-item">
              <div className="timeline-dot" />
              <p className="muted">May 2026 — July 2026</p>
              <h3>Full Stack Developer Intern</h3>
              <h4>HealonCal india Pvt. Ltd.</h4>
              <p>Worked on project and applied practical frontend development workflows using HTML, CSS, JavaScript, React and Git/GitHub.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot" />
              <p className="muted">Expected 2027</p>
              <h3>Bachelor of Computer Applications</h3>
              <h4>MJPRU University</h4>
              <p>Building a foundation across software development, web technologies and computer science fundamentals.</p>
            </div>
          </motion.div>
        </section>

        <section className="resume-banner section">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <p className="eyebrow">MY RESUME</p>
            <h2>Skills, experience and projects — all in one place.</h2>
            <p>See my experience, skills and projects in one place.</p>
            <div className="resume-actions">
              <a className="button button-primary" href="/resume.pdf" target="_blank" rel="noreferrer">View Resume <ArrowUpRight size={18} /></a>
              <a className="button button-ghost" href="/resume.pdf" download>Download PDF <Download size={18} /></a>
            </div>
          </motion.div>
        </section>

        <section id="contact" className="section contact-section">
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true }}
    variants={fadeUp}
  >
    <div className="section-label">
      <span>05</span> Contact
    </div>

    <h2>
      Let's build something <span>useful.</span>
    </h2>

    <p>
      If you're looking for a developer, have a project idea,
      or just want to connect, my inbox is open.
    </p>

    <form
  className="contact-form"
  onSubmit={handleSubmit}
>
  <div className="contact-form-row">
    <div className="contact-field">
      <label htmlFor="contact-name">Name</label>
      <input
        id="contact-name"
        name="name"
        type="text"
        placeholder="Your name"
        required
      />
    </div>

    <div className="contact-field">
      <label htmlFor="contact-email">Email</label>
      <input
        id="contact-email"
        name="email"
        type="email"
        placeholder="your@email.com"
        required
      />
    </div>
  </div>

  <div className="contact-field">
    <label htmlFor="contact-message">Message</label>
    <textarea
      id="contact-message"
      name="message"
      rows="5"
      placeholder="Tell me about your project..."
      required
    />
  </div>

  <button type="submit" className="contact-submit">
    Send Message
    <ArrowUpRight size={18} />
  </button>

  {formStatus && (
    <p className="form-status">
      {formStatus}
    </p>
  )}
</form>

    <div className="socials">
      <a
        href="https://github.com/Sujalsharma-25"
        target="_blank"
        rel="noreferrer"
        aria-label="Visit my GitHub profile"
      >
        <Github size={18} />
        GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/sujal-sharma25"
        target="_blank"
        rel="noreferrer"
        aria-label="Visit my LinkedIn profile"
      >
        <Linkedin size={18} />
        LinkedIn
      </a>
     <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=sujalsharma2003255@gmail.com"
  target="_blank"
  rel="noreferrer"
  aria-label="Send me an email"
>
  <Mail size={18} />
  Email
</a>
    </div>
  </motion.div>
</section>
      </main>

      <footer>
        <span>© 2026 Sujal Sharma</span>
        <span>Built with React · JavaScript · Framer Motion</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;