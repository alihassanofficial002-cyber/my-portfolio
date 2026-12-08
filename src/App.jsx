
import {
  ArrowUpRight,
  Code,
  Mail,
  MessageCircle,
  Layers,
  Database,
  Smartphone,
  Globe
} from "lucide-react";

function App() {
  const email = "ali.hassan.official.002@gmail.com";
  const whatsapp = "923094544002";

  const github = "https://github.com/alihassanofficial002-cyber";

  const propertyHub =
    "https://propertyhub-sigma-ten.vercel.app";

  return (
    <div className="portfolio">

      <nav className="navbar">
        <a href="#home" className="logo">
          Ali<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={17} />
        </a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">

            <div className="availability">
              <span></span> AVAILABLE FOR FREELANCE
            </div>

            <p className="eyebrow">
              HELLO, I'M ALI HASSAN
            </p>

            <h1>
              Building Digital
              <br />
              Experiences That
              <br />
              <span>Make An Impact.</span>
            </h1>

            <p className="hero-description">
              I'm a Web Developer focused on creating
              modern, responsive and user-friendly
              web applications.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code size={20} />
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

          <div className="hero-visual">
            <div className="visual-card">

              <div className="visual-top">
                <span>MY DEVELOPMENT SPACE</span>
                <Code size={22} />
              </div>

              <div className="code-window">
                <p><span>const</span> developer = {"{"}</p>
                <p className="indent">name: <b>'Ali Hassan'</b>,</p>
                <p className="indent">role: <b>'Web Developer'</b>,</p>
                <p className="indent">frontend: <b>'React'</b>,</p>
                <p className="indent">backend: <b>'Supabase'</b>,</p>
                <p className="indent">passion: <b>'Building'</b></p>
                <p>{"}"}</p>
              </div>

              <div className="tech-tags">
                <span>React</span>
                <span>Vite</span>
                <span>Supabase</span>
              </div>

            </div>

            <div className="floating-icon icon-one">
              <Code size={25} />
            </div>

            <div className="floating-icon icon-two">
              <Layers size={25} />
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <p className="section-label">01 / ABOUT ME</p>

          <h2>
            Turning ideas into <span>digital reality.</span>
          </h2>

          <p className="section-description">
            I'm an aspiring full-stack web developer who enjoys
            building practical digital solutions. My focus is on
            learning modern technologies and creating real-world
            applications that solve everyday problems.
          </p>
        </section>

        <section className="skills section" id="skills">
          <p className="section-label">02 / MY TOOLKIT</p>

          <h2>Technologies I work with.</h2>

          <div className="skills-grid">

            <div className="skill-card">
              <Code />
              <h3>React</h3>
              <p>Frontend development</p>
            </div>

            <div className="skill-card">
              <Globe />
              <h3>JavaScript</h3>
              <p>Web functionality</p>
            </div>

            <div className="skill-card">
              <Database />
              <h3>Supabase</h3>
              <p>Database and authentication</p>
            </div>

            <div className="skill-card">
              <Smartphone />
              <h3>Responsive Design</h3>
              <p>Mobile-friendly interfaces</p>
            </div>

          </div>
        </section>

        <section className="projects section" id="projects">
          <p className="section-label">03 / SELECTED WORK</p>

          <h2>Projects I've built.</h2>

          <div className="project-card">

            <div className="project-number">01</div>

            <div className="project-info">
              <span className="project-type">
                WEB APPLICATION
              </span>

              <h3>PropertyHub</h3>

              <p>
                A property listing platform built to help users
                explore properties for sale and rent, with an
                administration dashboard for managing listings.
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
                Visit Live Project <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="project-icon">
              <Layers size={65} />
            </div>

          </div>
        </section>

        <section className="contact section" id="contact">
          <p className="section-label">04 / GET IN TOUCH</p>

          <h2>Have a project in mind?</h2>

          <p>
            Let's work together and build something meaningful.
            Feel free to contact me through email or WhatsApp.
          </p>

          <div className="hero-buttons">

            <a
              href={`mailto:${email}`}
              className="primary-button"
            >
              <Mail size={18} />
              Email Me
              <ArrowUpRight size={18} />
            </a>

            <a
              href={`https://wa.me/${whatsapp}?text=Hi%20Ali%2C%20I%20am%20interested%20in%20your%20web%20development%20services.`}
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              <MessageCircle size={18} />
              WhatsApp Me
              <ArrowUpRight size={18} />
            </a>

          </div>
        </section>

      </main>

      <footer>
        <a href="#home" className="logo">
          Ali<span>.</span>
        </a>

        <p>© 2026 Ali Hassan. Built with React.</p>
      </footer>

    </div>
  );
}

export default App;
