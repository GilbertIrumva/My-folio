import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import "../../styles/Navbar.css";
import ThemeToggle from "../Common/ThemeToggle";

function Navbar() {
  const [navActive, setNavActive] = useState(false);

  const toggleNav = () => setNavActive((v) => !v);
  const closeMenu = () => setNavActive(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 1200) {
        closeMenu();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const links = [
    { to: "herosection", label: "Home" },
    { to: "AboutMe", label: "About" },
    { to: "Projects", label: "Projects" },
    { to: "Experience", label: "Experience" },
    { to: "Services", label: "Services" },
    { to: "MySkills", label: "Skills" },
    { to: "Resume", label: "Resume" },
    { to: "Contact", label: "Contact" },
  ];

  return (
    <nav className={`navbar ${navActive ? "navActive" : ""}`}>
      <div className="navbar-brand">
        <Link
          to="herosection"
          spy
          smooth={false}
          offset={-80}
          duration={0}
          onClick={closeMenu}
        >
          <span className="brand-mark">G</span>
          <span className="brand-name">{"<Gilbert/>"}</span>
        </Link>
      </div>

      <div className="navbar-actions">
        <ul className={`nav-links ${navActive ? "open" : ""}`}>
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                spy
                smooth={false}
                offset={-80}
                duration={0}
                activeClass="active"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <ThemeToggle />
      </div>

      <button
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={navActive}
        className={`nav-hamburger ${navActive ? "active" : ""}`}
        onClick={toggleNav}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

export default Navbar;
