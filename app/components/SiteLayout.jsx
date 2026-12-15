import { useState } from "react";
import { Link, NavLink } from "react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./SiteLayout.css";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Our Work", to: "/work" },
  { label: "Process", to: "/process" },
  { label: "Careers", to: "/careers" },
  { label: "FAQs", to: "/faqs" },
];

export default function SiteLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="vexora-site">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" onClick={closeMenu}>
            <span className="brand-name">VEXORA<span>.</span></span>
            <span className="brand-caption">TECHNOLOGIES</span>
          </Link>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav
            id="primary-navigation"
            className={`main-nav ${menuOpen ? "nav-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {item.label}
              </NavLink>
            ))}

            <Link to="/contact" className="header-cta" onClick={closeMenu}>
              Let's Talk <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      </header>

      <main className="site-main">{children}</main>

      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand-block">
            <Link to="/" className="brand footer-brand">
              <span className="brand-name">VEXORA<span>.</span></span>
              <span className="brand-caption">TECHNOLOGIES</span>
            </Link>
            <p>Building Digital Possibilities.</p>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <Link to="/about">About Us</Link>
            <Link to="/services">All Services</Link>
            <Link to="/web-development">Web Development</Link>
            <Link to="/software-solutions">Software Solutions</Link>
            <Link to="/digital-solutions">Digital Solutions</Link>
            <Link to="/work">Our Work</Link>
            <Link to="/case-studies">Case Studies</Link>
            <Link to="/process">Our Process</Link>
            <Link to="/faqs">FAQs</Link>
            <Link to="/careers">Careers / VGAP</Link>
          </div>

          <div className="footer-column">
            <h3>Get in touch</h3>
            <Link to="/contact">Contact Us</Link>
            <a href="mailto:hassan.website.dev@gmail.com">Email Us</a>
            <a
              href="https://wa.me/923254081009"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href="https://github.com/alihassanofficial002-cyber"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} VEXORA TECHNOLOGIES.</span>
          <span>Building Digital Possibilities.</span>
        </div>
      </footer>
    </div>
  );
}
