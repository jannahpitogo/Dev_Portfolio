import { useState } from "react"
import { Link, useRouterState } from "@tanstack/react-router"
// import github from "/images/github.webp"
// import linkedinIcon from "/images/linkedin.svg"

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  // Keep the visitor in the category they are browsing (dev or creative)
  const location = useRouterState({ select: (state) => state.location })
  const { pathname } = location
  let category = location.search?.category
  if (!category) {
    if (pathname.startsWith("/admin")) category = sessionStorage.getItem("portfolio-category")
    else if (pathname.startsWith("/tech/")) category = "dev"
    else if (pathname !== "/" && pathname !== "/services") category = "creative"
    else category = sessionStorage.getItem("portfolio-category")
  }
  category = category === "creative" ? "creative" : "dev"
  const homeSearch = { category }

  return (
    <nav className={`nav ${isMenuOpen ? "nav--open" : ""}`}>
      <header className="nav-header">
        <div className="logo">
          <Link to="/" search={homeSearch} onClick={closeMenu}>jannahpitogo</Link>
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links ${isMenuOpen ? "nav-links--open" : ""}`}>
          <Link to="/" search={homeSearch} onClick={closeMenu}>HOME</Link>
          <Link to="/" search={homeSearch} hash="work" onClick={closeMenu}>WORK</Link>
          <Link to="/" search={homeSearch} hash="experiences" onClick={closeMenu}>EXPERIENCES</Link>
          <Link to="/services" onClick={closeMenu}>SERVICES</Link>
          <Link to="/" search={homeSearch} hash="about" onClick={closeMenu}>ABOUT</Link>
          <Link to="/" search={homeSearch} hash="contact" onClick={closeMenu}>CONTACT</Link>

          {/* <div className="nav-socials">
            <a
              href="https://github.com/jannahpitogo"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={github}
                alt="github logo"
                className="link-logo"
              />
            </a>

            <a
              href="https://www.linkedin.com/in/jannah-pitogo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={linkedinIcon}
                alt="linkedin logo"
                className="link-logo"
              />
            </a>
          </div> */}

          <a
            href="https://calendly.com/pitogojannah/discoverycall"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-book-btn"
            onClick={closeMenu}
          >
            Book an appointment
          </a>
        </div>
      </header>
    </nav>
  )
}
