import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import jannah from "../assets/jannah-cutout.webp";
import { Tech, Creative } from "./techstack";

const heroContent = {
  dev: {
    title: "Web Developer & Automation Specialist",
    intro:
      "Hi, I'm Jannah! A Web Developer and Automation Specialist who loves combining creativity and technology to build solutions. I am passionate about making web applications, automating tasks, and learning new ways to make things work better.",
    Stack: Tech,
  },
  creative: {
    title: "Administrative & Multimedia Designer",
    intro:
      "Hi, I'm Jannah! An Executive Assistant and Administrative Specialist who keeps busy professionals and teams organized. I handle scheduling, email and client communication, and day-to-day operations, with the design and tech skills to take care of the extras too.",
    Stack: Creative,
  },
};

export default function Hero({ setActiveCategory, activeCategory }) {
  const category = activeCategory === "dev" ? "dev" : "creative";
  const { title, intro, Stack } = heroContent[category];

  return (
    <section className="hero">
      <div className="hero-main">
        <div className="hero-content">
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
                ADMINISTRATIVE &amp; CREATIVE
              </Link>
            </span>
          </div>

          <h1 className="hero-title">
            <motion.span
              key={category}
              style={{ display: "inline-block" }}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 10,
              }}
            >
              {title}
            </motion.span>
          </h1>

          <p>{intro}</p>

          <div className="hero-cta-row">
            <a
              href="https://calendly.com/pitogojannah/discoverycall"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-book-btn"
            >
              Book an appointment
            </a>
            <Link className="nav-book-btn" to="/services">
              Explore services
            </Link>
          </div>
        </div>

        <div className="hero-portrait">
          <img src={jannah} alt="Jannah Pitogo" width="600" height="750" fetchPriority="high" />
        </div>
      </div>

      <Stack />
    </section>
  );
}
