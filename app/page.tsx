
import Image from "next/image";

type Project = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
  accomplishments?: string[];
  github?: string;
};

const projects: Project[] = [
  {
    title: "OT Intrusion Detection System",
    category: "Cybersecurity & Embedded Systems",
    description:
      "A senior design project focused on detecting suspicious operational technology commands and preventing unauthorized breaker trips through independent verification.",
    technologies: ["STM32", "CLICK PLC", "Embedded Systems"],
    status: "In Development",
    accomplishments: [
      "Contributed to the software design and system verification approach.",
      "Researched software tools for hardware communication and monitoring.",
      "Contributed to project specifications, documentation, and planning.",
    ],
  },
  {
    title: "Alma Market",
    category: "Full-Stack Software Development",
    description:
      "A student marketplace designed to allow university students to buy and sell items within their campus community.",
    technologies: ["Next.js", "PostgreSQL", "Vercel", "GitHub"],
    status: "Team Project",
    accomplishments: [
      "Collaborated on the development of a student marketplace.",
      "Contributed to project documentation and software quality assurance.",
      "Participated in GitHub pull request reviews and collaborative development.",
    ],
  },
  {
    title: "Personalized SIEM",
    category: "Cybersecurity & Security Operations",
    description:
      "A security monitoring environment for analyzing network traffic, investigating malware activity, and visualizing security events.",
    technologies: ["Kali Linux", "Graylog", "Suricata", "Zeek"],
    status: "Academic Project",
    accomplishments: [
      "Configured a personalized security monitoring environment using Graylog.",
      "Analyzed 19,397 network packets during an AsyncRAT malware investigation.",
      "Created five dashboards for monitoring and analyzing security events.",
      "Documented investigation findings and suspicious network activity.",
    ],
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
    accomplishments: [
      "Designed a normalized relational database structure.",
      "Developed SQL queries to support data retrieval and reporting.",
      "Worked with web interfaces for managing and displaying database records.",
    ],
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
    accomplishments: [
      "Implemented patient prioritization using Java data structures.",
      "Used PriorityQueue, HashMap, and LinkedList to manage patient information.",
      "Tested queue prioritization and patient data updates.",
    ],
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
  {
    category: "Professional Skills",
    items: [
      "Technical Documentation",
      "Problem Solving",
      "Team Collaboration",
      "Research",
      "Communication",
      "Software Testing",
    ],
  },
];

const achievements = [
  {
    title: "Legacy Scholarship",
    date: "2023 – Present",
    description:
      "Scholarship recipient at Houston Christian University.",
  },
  {
    title: "Cogswell-Ford Scholarship II",
    date: "2024 – Present",
    description:
      "Scholarship recipient at Houston Christian University.",
  },
  {
    title: "National Cyber League",
    date: "January – May 2026",
    description:
      "Participated in a national cybersecurity competition involving cryptography, log analysis, network traffic analysis, and web application security.",
  },
  {
    title: "Women in Cybersecurity (WiCyS)",
    date: "September 2023 – Present",
    description:
      "Member of a professional community supporting education and development in cybersecurity.",
  },
];

export default function Home() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo">
          AA.
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        {/* HOME */}

        <section id="home" className="hero">
          <div className="hero-layout">
            <div className="hero-content">
              <p className="eyebrow">
                WELCOME TO MY PORTFOLIO
              </p>

              <h1>
                Adeyosola <span>Adelaja.</span>
              </h1>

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
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/adeyosola-adelaja/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button"
                >
                  LinkedIn
                </a>

                <a
                  href="/documents/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button"
                >
                  View Résumé
                </a>
              </div>

              <p className="hero-location">
                Houston, Texas · Expected Graduation: Spring 2027
              </p>
            </div>

            <div className="hero-profile">
              <div className="profile-frame">
                <Image
                  src="/images/profile.JPG"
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

        {/* ABOUT ME */}

        <section id="about" className="section">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2 className="section-title">About Me</h2>

          <div className="about-content">
            <p>
              I am a Computer Science undergraduate at Houston
              Christian University with interests in software
              engineering, cybersecurity, data analytics, and
              emerging technologies.
            </p>

            <p>
              Throughout my academic journey, I have gained hands-on
              experience developing software applications, designing
              relational databases, investigating network traffic,
              and working with embedded systems. These experiences
              have strengthened my technical, analytical, and
              problem-solving skills.
            </p>

            <p>
              My professional experience has also allowed me to
              develop skills in technical research, systems
              integration, documentation, teamwork, and stakeholder
              communication.
            </p>

            <p>
              This portfolio presents my academic projects,
              professional experience, accomplishments, and
              technical development. It reflects my commitment to
              continuous learning and applying computer science
              concepts to practical, real-world challenges.
            </p>

            <p>
              I am interested in opportunities in software
              engineering, cybersecurity, data analytics, and
              technology-related roles where I can continue learning
              and contribute to meaningful solutions.
            </p>
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}

        <section id="experience" className="section">
          <p className="eyebrow">PROFESSIONAL DEVELOPMENT</p>

          <h2 className="section-title">
            Professional Experience
          </h2>

          <div className="education-card">
            <p className="project-category">
              May 2026 – August 2026
            </p>

            <h3>Systems Integration Intern</h3>

            <p>
              Houston Christian University &amp; First Baptist
              Church El Campo
            </p>

            <p>FLEC Lighting Sync Project</p>

            <p className="experience-description">
              Collaborated on a three-person team to integrate
              audio and lighting control systems using MIDI-over-WiFi
              technology, allowing stage lighting to synchronize
              with live music.
            </p>

            <h4>Key Accomplishments</h4>

            <ul className="accomplishment-list">
              <li>
                Served as the Research, Documentation and Reporting
                lead for the project.
              </li>

              <li>
                Researched Prime Multitrack and LightKey to determine
                an appropriate systems integration approach.
              </li>

              <li>
                Identified and helped resolve a software subscription
                issue that was blocking the integration.
              </li>

              <li>
                Created the client handoff documentation, including
                system setup, operating procedures, and troubleshooting.
              </li>

              <li>
                Contributed to the successful delivery of a working
                system approved by the client and faculty sponsor.
              </li>
            </ul>

            <div className="tags">
              {[
                "Systems Integration",
                "Technical Research",
                "MIDI",
                "Documentation",
                "Team Collaboration",
                "Troubleshooting",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <section id="projects" className="section">
          <p className="eyebrow">WHAT I HAVE BUILT</p>

          <h2 className="section-title">Featured Projects</h2>

          <p className="section-description">
            A collection of academic and collaborative projects
            demonstrating my technical skills, personal
            contributions, and practical experience across
            different areas of computer science.
          </p>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
                className="project-card"
                key={project.title}
              >
                <div className="project-top">
                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <p className="project-category">
                  {project.category}
                </p>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                {project.accomplishments && (
                  <div className="project-accomplishments">
                    <h4>My Contributions &amp; Accomplishments</h4>

                    <ul className="accomplishment-list">
                      {project.accomplishments.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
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

        {/* TECHNICAL SKILLS */}

        <section id="skills" className="section">
          <p className="eyebrow">MY TECHNICAL TOOLKIT</p>

          <h2 className="section-title">Technical Skills</h2>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div
                className="skill-card"
                key={skill.category}
              >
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

        {/* EDUCATION */}

        <section id="education" className="section">
          <p className="eyebrow">ACADEMIC BACKGROUND</p>

          <h2 className="section-title">Education</h2>

          <div className="education-card">
            <h3>Houston Christian University</h3>

            <p>Bachelor of Science in Computer Science</p>

            <p>Houston, Texas</p>

            <p>August 2023 – Present</p>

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
                "Operating Systems",
                "Theory of Computing",
                "Discrete Mathematics",
                "Probability & Statistics",
              ].map((course) => (
                <span key={course}>{course}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}

        <section id="achievements" className="section">
          <p className="eyebrow">
            RECOGNITION &amp; INVOLVEMENT
          </p>

          <h2 className="section-title">
            Achievements &amp; Activities
          </h2>

          <div className="skills-grid">
            {achievements.map((achievement) => (
              <article
                className="skill-card achievement-card"
                key={achievement.title}
              >
                <p className="project-category">
                  {achievement.date}
                </p>

                <h3>{achievement.title}</h3>

                <p>{achievement.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section id="contact" className="section contact-section">
          <p className="eyebrow">LET&apos;S CONNECT</p>

          <h2 className="section-title">Get In Touch</h2>

          <p>
            I am interested in opportunities to learn, collaborate,
            and contribute to meaningful technology projects.
            Feel free to connect with me through LinkedIn or GitHub.
          </p>

          <div className="contact-buttons">
            <a
              href="https://www.linkedin.com/in/adeyosola-adelaja/"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button"
            >
              Connect on LinkedIn
            </a>

            <a
              href="https://github.com/Adeyosolaa"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              Connect on GitHub
            </a>

            <a
              href="/documents/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              View Résumé
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Adeyosola Adelaja. All rights reserved.</p>
        <p>Built with Next.js.</p>
      </footer>
    </div>
  );
}
