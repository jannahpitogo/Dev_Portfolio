import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Tech, Creative } from "./techstack";

export default function Hero({ setActiveCategory, activeCategory }) {
  return (
    <section className="hero">
      <div className="live-indicator-holder">
        <span className="indicator">
          <div className={activeCategory === "dev" ? "circle blink" : "circle"} aria-hidden="true"></div>

          <Link
            className={`portfolio-main_button ${activeCategory === "dev" ? "active" : ""}`}
            to="/?category=dev"
            onClick={() => setActiveCategory("dev")}
          >
            DEV
          </Link>
        </span>

        <span className="indicator">
          <div className={activeCategory === "creative" ? "circle blink" : "circle"} aria-hidden="true"></div>

          <Link
            className={`portfolio-main_button ${activeCategory === "creative" ? "active" : ""}`}
            to="/?category=creative"
            onClick={() => setActiveCategory("creative")}
          >
            CREATIVE
          </Link>
        </span>
      </div>

      {activeCategory === "dev" ? (
        <div className="hero-content">
          <h1 className="hero-title">
            <motion.span
              key={activeCategory}
              style={{ display: "inline-block" }}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 10,
              }}
            >
              Web Developer & Automation Specialist
            </motion.span>
          </h1>
          <p>
            Hi, I'm Jannah! A Web Developer and Automation Specialist who 
            loves combining creativity and technology to build solutions. 
            I am passionate about making web applications, automating tasks, and 
            learning new ways to make things work better.
          </p>
          <div className="hero-cta-row">
            <a
              href="https://calendly.com/pitogojannah/discoverycall"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-book-btn"
            >
              Book an appointment
            </a>
            <Link className="nav-book-btn" to="/" hash="work">
              Explore services
            </Link>
          </div>
          <Tech></Tech>
        </div>
      ) : (
        <div className="hero-content">
          <h1 className="hero-title hero-title--creative">
            <motion.span
              key={activeCategory}
              style={{ display: "block", whiteSpace: "nowrap", fontSize: "clamp(1rem, 3.5vw, 3.5rem)" }}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 10,
              }}
            >
              Administrative & Multimedia Designer
            </motion.span>
          </h1>
          <p>
            Hi, I'm Jannah! Multimedia Artist specializing in graphic design, 3D modeling, simple 3D animation,
            video editing, and digital media. Combining creative and technical skills to produce high-quality output.
          </p>
          <div className="hero-cta-row">
            <a
              href="https://calendly.com/pitogojannah/discoverycall"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-book-btn"
            >
              Book an appointment
            </a>
            <Link className="nav-book-btn" to="/" hash="work">
              Explore services
            </Link>
          </div>
          <Creative></Creative>
        </div>
      )}
    </section>
  );
}