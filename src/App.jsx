
import "./App.css";

import {
  ArrowUpRight,
  Code2,
  Mail,
  MessageCircle,
  Layers,
  Database,
  Smartphone,
  Globe,
  Sparkles,
  BriefcaseBusiness,
  CheckCircle2,
  Workflow,
  Monitor
} from "lucide-react";

function App() {
  const email = "hassan.website.dev@gmail.com";
  const whatsapp = "923254081009";

  const github =
    "https://github.com/alihassanofficial002-cyber";

  const propertyHub =
    "https://propertyhub-sigma-ten.vercel.app";

  const portfolioMessage =
    "Hi, I am interested in discussing a website or web application project.";

  const services = [
    {
      icon: <Globe />,
      title: "Custom Website Development",
      description:
        "Professional, responsive websites designed around your business goals."
    },
    {
      icon: <Layers />,
      title: "Web Application Development",
      description:
        "Functional web applications with custom features and user-friendly interfaces."
    },
    {
      icon: <Database />,
      title: "Admin Dashboards",
      description:
        "Easy-to-use dashboards to manage your business data and content."
    },
    {
      icon: <Workflow />,
      title: "Database Integration",
      description:
        "Connect your application with databases and authentication systems."
    },
    {
      icon: <Smartphone />,
      title: "Responsive Design",
      description:
        "Web experiences that work smoothly across mobile, tablet and desktop."
    },
    {
      icon: <BriefcaseBusiness />,
      title: "Website Maintenance",
      description:
        "Ongoing technical support, improvements and website updates."
    }
  ];

  const technologies = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Vite",
    "Supabase",
    "GitHub",
    "Capacitor"
  ];

  return (
    <div className="portfolio" id="home">

      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#home" className="logo">
          Hassan<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={17} />
        </a>
      </nav>

      <main>

        {/* HERO SECTION */}

        <section className="hero">

          <div className="hero-content">

            <div className="availability">
              <span></span>
              AVAILABLE FOR PROJECTS
            </div>

            <p className="eyebrow">
              HELLO, I'M HASSAN RAJPOOT
            </p>

            <h1>
              I Build Custom
              <br />
              Digital Solutions
              <br />
              <span>For Your Business.</span>
            </h1>

            <p className="hero-description">
              I develop modern websites and custom web
              applications that help businesses build
              their online presence, improve workflows
              and bring ideas to life.
            </p>

            <div className="hero-buttons">

              <a href="#projects" className="primary-button">
                Explore My Work
                <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-button">
                Start a Project
              </a>

            </div>

            <div className="social-links">

              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 size={20} />
              </a>

              <a
                href={`mailto:${email}`}
                aria-label="Email"
              >
                <Mail size={20} />
              </a>

              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>

            </div>

          </div>

          {/* HERO VISUAL */}

          <div className="hero-visual">

            <div className="aurora-glow"></div>

            <div className="visual-card">

              <div className="visual-top">
                <span>MY DEVELOPMENT SPACE</span>
                <Sparkles size={21} />
              </div>

              <div className="code-window">

                <p>
                  <span>const</span> developer = {"{"}
                </p>

                <p className="indent">
                  name: <b>'Hassan Rajpoot'</b>,
                </p>

                <p className="indent">
                  role: <b>'Web Developer'</b>,
                </p>

                <p className="indent">
                  services: <b>'Custom Solutions'</b>,
                </p>

                <p className="indent">
                  frontend: <b>'React'</b>,
                </p>

                <p className="indent">
                  database: <b>'Supabase'</b>,
                </p>

                <p className="indent">
                  focus: <b>'Your Ideas'</b>
                </p>

                <p>{"}"}</p>

              </div>

              <div className="tech-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>Supabase</span>
              </div>

            </div>

            <div className="floating-icon icon-one">
              <Code2 size={25} />
            </div>

            <div className="floating-icon icon-two">
              <Layers size={25} />
            </div>

          </div>

        </section>

        {/* ABOUT SECTION */}

        <section className="about section" id="about">

          <p className="section-label">
            01 / ABOUT ME
          </p>

          <h2>
            Turning your ideas into
            <span> digital solutions.</span>
          </h2>

          <p className="section-description">
            I'm a web developer focused on creating
            practical digital solutions for businesses
            and individuals. I work with modern web
            technologies to build responsive websites,
            custom web applications and easy-to-manage
            digital platforms.

            <br /><br />

            My approach is simple: understand the
            requirement, plan the solution and build
            something useful, reliable and easy to use.
          </p>

        </section>

        {/* SERVICES SECTION */}

        <section className="services section" id="services">

          <p className="section-label">
            02 / WHAT I OFFER
          </p>

          <h2>
            Solutions built around
            <span> your needs.</span>
          </h2>

          <p className="section-description">
            From business websites to custom web
            applications, I help turn your requirements
            into functional digital experiences.
          </p>

          <div className="services-grid">

            {services.map((service, index) => (
              <div className="service-card" key={index}>
                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <ArrowUpRight className="service-arrow" size={19} />
              </div>
            ))}

          </div>

        </section>

        {/* SKILLS SECTION */}

        <section className="skills section" id="skills">

          <p className="section-label">
            03 / MY TOOLKIT
          </p>

          <h2>
            Technologies I work with.
          </h2>

          <p className="section-description">
            Tools and technologies I use to build
            modern web experiences.
          </p>

          <div className="skills-grid">

            <div className="skill-card">
              <Code2 />
              <h3>Frontend Development</h3>
              <p>HTML, CSS, JavaScript, React</p>
            </div>

            <div className="skill-card">
              <Database />
              <h3>Backend & Database</h3>
              <p>Supabase, Database Integration</p>
            </div>

            <div className="skill-card">
              <Monitor />
              <h3>Web Development</h3>
              <p>Vite, Responsive Interfaces</p>
            </div>

            <div className="skill-card">
              <Smartphone />
              <h3>Mobile Integration</h3>
              <p>Capacitor, Mobile-friendly Apps</p>
            </div>

          </div>

          <div className="technology-list">
            {technologies.map((technology) => (
              <span key={technology}>
                {technology}
              </span>
            ))}
          </div>

        </section>

        {/* PROJECTS SECTION */}

       ```jsx
<section className="projects section" id="projects">

  <p className="section-label">
    04 / SELECTED WORK
  </p>

  <h2>
    Projects I've built.
  </h2>

  <p className="section-description">
    A look at some of my development work
    and practical projects.
  </p>

  {/* PROJECT 01 — PROPERTYHUB */}

  <div className="project-card">

    <div className="project-number">
      01
    </div>

    <div className="project-info">

      <span className="project-type">
        WEB APPLICATION
      </span>

      <h3>PropertyHub</h3>

      <p>
        A property listing platform that allows
        visitors to explore properties for sale
        and rent. It includes an admin dashboard
        to add, edit, delete and manage property
        listings.
      </p>

      <div className="project-tags">
        <span>React</span>
        <span>Vite</span>
        <span>Supabase</span>
        <span>Capacitor</span>
      </div>

      <a
        href={propertyHub}
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        Visit Live Project
        <ArrowUpRight size={18} />
      </a>

    </div>

    <div className="project-icon">
      <Layers size={65} />
    </div>

  </div>

  {/* PROJECT 02 — CEDARSTONE */}

  <div className="project-card">

    <div className="project-number">
      02
    </div>

    <div className="project-info">

      <span className="project-type">
        HOSPITALITY WEBSITE
      </span>

      <h3>Cedarstone Hospitality Group</h3>

      <p>
        An independent portfolio concept for a hospitality
        and property management group. Features a modern
        responsive design with dedicated service pages,
        resources, careers and contact sections.
      </p>

      <div className="project-tags">
        <span>Next.js</span>
        <span>TypeScript</span>
        <span>Tailwind CSS</span>
        <span>Responsive Design</span>
      </div>

      <a
        href="https://cedarstone-hospitality.vercel.app/"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        Visit Live Project
        <ArrowUpRight size={18} />
      </a>

      <a
        href="https://github.com/alihassanofficial002-cyber/cedarstone-hospitality"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        View Source Code
        <ArrowUpRight size={18} />
      </a>

    </div>

    <div className="project-icon">
      <Layers size={65} />
    </div>

  </div>

  <div className="project-note">
    <CheckCircle2 size={18} />
    More projects and case studies coming soon.
  </div>

</section>
```

        {/* WORK PROCESS */}

        <section className="process section">

          <p className="section-label">
            05 / HOW I WORK
          </p>

          <h2>
            A simple process.
            <span> Clear results.</span>
          </h2>

          <div className="process-grid">

            <div className="process-card">
              <span>01</span>
              <h3>Understand</h3>
              <p>
                Discuss your business, goals and
                project requirements.
              </p>
            </div>

            <div className="process-card">
              <span>02</span>
              <h3>Plan & Design</h3>
              <p>
                Prepare the structure and design
                according to your needs.
              </p>
            </div>

            <div className="process-card">
              <span>03</span>
              <h3>Develop</h3>
              <p>
                Build and test your website or
                application.
              </p>
            </div>

            <div className="process-card">
              <span>04</span>
              <h3>Deliver</h3>
              <p>
                Complete the agreed project and
                provide handover support.
              </p>
            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section className="contact section" id="contact">

          <p className="section-label">
            06 / GET IN TOUCH
          </p>

          <h2>
            Have an idea?
            <br />
            <span>Let's build it.</span>
          </h2>

          <p>
            Have a website or web application in mind?
            Tell me about your project. I'd be happy
            to discuss your requirements and explore
            how we can work together.
          </p>

          <div className="hero-buttons">

            <a
              href={`mailto:${email}?subject=Project%20Inquiry`}
              className="primary-button"
            >
              <Mail size={18} />
              Email Me
              <ArrowUpRight size={18} />
            </a>

            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(portfolioMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              <MessageCircle size={18} />
              WhatsApp Me
              <ArrowUpRight size={18} />
            </a>

          </div>

          <div className="contact-details">

            <a href={`mailto:${email}`}>
              <Mail size={18} />
              {email}
            </a>

            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              +92 325 4081009
            </a>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer>

        <a href="#home" className="logo">
          Hassan<span>.</span>
        </a>

        <p>
          © 2026 Hassan Rajpoot. Built with React.
        </p>

        <a href="#home" className="back-to-top">
          Back to top <ArrowUpRight size={16} />
        </a>

      </footer>

    </div>
  );
}

export default App;
