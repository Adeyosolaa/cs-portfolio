import Image from "next/image";
const projects = [
  {
    title: "OT Intrusion Detection System",
    category: "Cybersecurity & Embedded Systems",
    description:
      "A senior design project focused on detecting suspicious operational technology commands and preventing unauthorized breaker trips through independent verification.",
    technologies: ["STM32", "CLICK PLC", "Embedded Systems"],
    status: "In Development",
  },
  {
    title: "Alma Market",
    category: "Full-Stack Software Development",
    description:
      "A student marketplace designed to allow university students to buy and sell items within their campus community.",
    technologies: ["Next.js", "PostgreSQL", "Vercel", "GitHub"],
    status: "Team Project",
  },
  {
    title: "Personalized SIEM",
    category: "Cybersecurity & Security Operations",
    description:
      "A security monitoring environment for analyzing network traffic, investigating malware activity, and visualizing security events.",
    technologies: ["Kali Linux", "Graylog", "Suricata", "Zeek"],
    status: "Academic Project",
  },
  {
    title: "MedFlow",
    category: "Web & Database Development",
    description:
      "A neighborhood health clinic management system designed to organize healthcare records and support clinic operations.",
    technologies: ["PHP", "SQL", "HTML", "XAMPP"],
    status: "Academic Project",
  },
  {
    title: "Fundraiser Database Portal",
    category: "Database Management",
    description:
      "A relational database application for managing donors, fundraising events, donations, payments, volunteers, and reports.",
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
    status: "Academic Project",
    github:
      "https://github.com/Adeyosolaa/-Fundraiser-Database-Portal",
  },
  {
    title: "Hospital Patient Queue System",
    category: "Data Structures & Algorithms",
    description:
      "A Java application that manages patient registration, prioritizes patients by severity, and records treatment information.",
    technologies: ["Java", "Priority Queues", "CSV", "IntelliJ"],
    status: "Academic Project",
  },
];

const skills = [
  {
    category: "Programming Languages",
    items: ["Python", "Java", "C/C++", "JavaScript", "PHP", "SQL"],
  },
  {
    category: "Software Development",
    items: ["Next.js", "HTML", "CSS", "Git", "GitHub", "REST APIs"],
  },
  {
    category: "Cybersecurity",
    items: ["Kali Linux", "Wireshark", "Graylog", "Suricata", "Zeek"],
  },
  {
    category: "Databases & Analytics",
    items: ["MySQL", "PostgreSQL", "Excel", "R", "Google Colab"],
  },
  {
    category: "Embedded Systems",
    items: ["Arduino", "STM32", "Raspberry Pi", "PLC"],
  },
  {
    category: "Development Tools",
    items: ["VS Code", "IntelliJ IDEA", "XAMPP", "VirtualBox", "Vercel"],
  },
];

export default function Home() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo">AA.</a>

        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
      
    
<section id="home" className="hero">
  <div className="hero-layout">
    <div className="hero-content">
      <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

      <h1>Adeyosola <span>Adelaja.</span></h1>

      <h2>Computer Science Student</h2>

      <p className="hero-description">
        Exploring the intersection of software engineering,
        cybersecurity, data analytics, and technology to
        develop practical solutions to real-world problems.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="primary-button">
          Explore My Projects
        </a>

        <a
          href="https://github.com/Adeyosolaa"
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-button"
        >
          GitHub Profile
        </a>
      </div>

      <p className="hero-location">
        Houston, Texas · Expected Graduation: Spring 2027
      </p>
    </div>

    <div className="hero-profile">
      <div className="profile-frame">
        <Image
          src="/images/profile.jpg"
          alt="Adeyosola Adelaja"
          width={400}
          height={400}
          className="profile-image"
          priority
        />
      </div>
    </div>
  </div>
</section>

    

        <section id="about" className="section">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2 className="section-title">About Me</h2>

          <div className="about-content">
            <p>
              I am a Computer Science student at Houston Christian
              University with interests in software development,
              cybersecurity, database management, and emerging
              technologies.
            </p>

            <p>
              Through academic and collaborative projects, I have
              gained hands-on experience developing applications,
              designing relational databases, analyzing network
              traffic, and working with hardware and software systems.
            </p>

            <p>
              I enjoy learning new technologies, solving problems,
              and applying technical concepts to practical situations.
              This portfolio highlights my projects, technical skills,
              and continued growth in computer science.
            </p>
          </div>
        </section>

        <section id="projects" className="section">
          <p className="eyebrow">WHAT I HAVE BUILT</p>
          <h2 className="section-title">Featured Projects</h2>

          <p className="section-description">
            A collection of academic and collaborative projects
            across different areas of computer science.
          </p>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-top">
                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    View Repository →
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <p className="eyebrow">MY TECHNICAL TOOLKIT</p>
          <h2 className="section-title">Technical Skills</h2>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill.category}>
                <h3>{skill.category}</h3>

                <div className="tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <p className="eyebrow">ACADEMIC BACKGROUND</p>
          <h2 className="section-title">Education</h2>

          <div className="education-card">
            <h3>Houston Christian University</h3>
            <p>Computer Science</p>
            <p>Houston, Texas</p>
            <p>Expected Graduation: Spring 2027</p>

            <h4>Relevant Coursework</h4>

            <div className="tags">
              {[
                "Software Engineering",
                "Data Structures",
                "Computer Architecture",
                "Database Systems",
                "Computer Networks",
                "Security Operations",
                "Data Analytics",
              ].map((course) => (
                <span key={course}>{course}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2 className="section-title">Get In Touch</h2>

          <p>
            I am interested in opportunities to learn, collaborate,
            and contribute to meaningful technology projects.
          </p>

          <a
            href="https://github.com/Adeyosolaa"
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            Connect on GitHub
          </a>
        </section>
      </main>

      <footer>
        <p>© 2026 Adeyosola Adelaja. All rights reserved.</p>
        <p>Built with Next.js.</p>
      </footer>
    </div>
  );
}
