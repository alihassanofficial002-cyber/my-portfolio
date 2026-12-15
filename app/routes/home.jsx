import { Link } from "react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Layers3,
  Smartphone,
  Workflow,
} from "lucide-react";
import "./Home.css";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Web Development",
    description:
      "Modern, responsive websites built to strengthen your digital presence and turn visitors into customers.",
    link: "/web-development",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Software Solutions",
    description:
      "Practical web applications, custom dashboards and digital systems designed around business needs.",
    link: "/software-solutions",
  },
  {
    number: "03",
    icon: Smartphone,
    title: "Digital Solutions",
    description:
      "Digital experiences and solutions that help businesses connect with their audiences.",
    link: "/digital-solutions",
  },
  {
    number: "04",
    icon: Workflow,
    title: "Ongoing Support",
    description:
      "Reliable improvements, maintenance and technical support as your digital products grow.",
    link: "/services",
  },
];

export function meta() {
  return [
    { title: "VEXORA TECHNOLOGIES | Building Digital Possibilities" },
    {
      name: "description",
      content:
        "VEXORA TECHNOLOGIES builds modern websites, web applications and digital solutions for businesses.",
    },
    { name: "robots", content: "index, follow" },
  ];
}

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/videos/vexora-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-overlay" aria-hidden="true" />

        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="status-dot" />
            TECHNOLOGY · INNOVATION · POSSIBILITY
          </div>

          <h1>
            We build
            <br />
            <span>what's next.</span>
          </h1>

          <p className="hero-description">
            Turning ambitious ideas into powerful digital experiences.
            We create websites, applications and technology solutions
            that move businesses forward.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="button-primary">
              Start a Project <ArrowUpRight size={18} />
            </Link>
            <Link to="/work" className="button-secondary">
              Explore Our Work
            </Link>
          </div>

          <div className="hero-scroll">
            <ArrowDown size={15} />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>

        <div className="hero-side-label">BUILDING DIGITAL POSSIBILITIES.</div>
        <div className="hero-index">01 / 04</div>
      </section>

      <section className="intro-section section-shell">
        <div className="section-kicker">01 — WHO WE ARE</div>
        <div className="intro-content">
          <h2>
            Technology should do more than work.
            <span> It should move you forward.</span>
          </h2>
          <div className="intro-copy">
            <p>
              VEXORA TECHNOLOGIES is a digital solutions brand focused on
              building useful, thoughtful and modern technology experiences.
            </p>
            <Link to="/about" className="text-link">
              Discover VEXORA <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="services-section section-shell">
        <div className="section-heading">
          <div>
            <div className="section-kicker">02 — WHAT WE DO</div>
            <h2>Ideas into <span>impact.</span></h2>
          </div>
          <Link to="/services" className="text-link">
            All Services <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link to={service.link} className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span>{service.number}</span>
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-arrow">
                  Explore <ArrowUpRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="work-section section-shell">
        <div className="section-heading">
          <div>
            <div className="section-kicker">03 — SELECTED WORK</div>
            <h2>Built with <span>purpose.</span></h2>
          </div>
          <Link to="/work" className="text-link">
            View All Work <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="work-grid">
          <a
            className="work-card work-propertyhub"
            href="https://propertyhub-sigma-ten.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            <div className="work-visual propertyhub-visual">
              <span className="work-visual-label">PROPERTY PLATFORM</span>
              <div className="visual-window">
                <div className="visual-window-bar">
                  <i /><i /><i />
                  <span>PROPERTYHUB</span>
                </div>
                <div className="visual-window-content">
                  <span>FIND YOUR PLACE.</span>
                  <strong>PropertyHub</strong>
                  <div className="visual-lines"><i /><i /><i /></div>
                </div>
              </div>
            </div>
            <div className="work-card-info">
              <div>
                <span>WEB APPLICATION · REACT</span>
                <h3>PropertyHub</h3>
              </div>
              <ArrowUpRight size={22} />
            </div>
          </a>

          <a
            className="work-card work-cedarstone"
            href="https://cedarstone-hospitality.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            <div className="work-visual cedarstone-visual">
              <span className="work-visual-label">HOSPITALITY EXPERIENCE</span>
              <div className="cedarstone-preview">
                <span>CEDARSTONE</span>
                <strong>Hospitality<br />Reimagined.</strong>
                <i />
              </div>
            </div>
            <div className="work-card-info">
              <div>
                <span>WEBSITE · DIGITAL EXPERIENCE</span>
                <h3>Cedarstone Hospitality</h3>
              </div>
              <ArrowUpRight size={22} />
            </div>
          </a>
        </div>
      </section>

      <section className="process-section section-shell">
        <div className="section-kicker">04 — HOW WE WORK</div>
        <div className="process-heading">
          <h2>Clear thinking.<br /><span>Thoughtful execution.</span></h2>
          <p>
            Good digital products begin with understanding the problem.
            Our process keeps every step focused on the outcome.
          </p>
        </div>

        <div className="process-steps">
          {[
            ["01", "Discover", "Understand the idea, goals and requirements."],
            ["02", "Plan", "Define the right approach and project direction."],
            ["03", "Build", "Develop, refine and test the solution."],
            ["04", "Deliver", "Launch and support the finished experience."],
          ].map(([number, title, description]) => (
            <div className="process-step" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="home-cta">
        <div className="cta-glow" aria-hidden="true" />
        <div className="section-kicker">HAVE AN IDEA?</div>
        <h2>Let's build something<br /><span>meaningful.</span></h2>
        <p>Have a project in mind? Let's talk about what we can create together.</p>
        <Link to="/contact" className="button-primary">
          Start a Conversation <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  );
}




