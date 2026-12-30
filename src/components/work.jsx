import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { useProjects } from "../lib/projects.js";
import { CreativeLongForm, CreativeShorts } from "./video.jsx";
import { CreativeTools } from "./techstack.jsx";
import PhotoGallery from "./gallery.jsx";


export default function Work({ activeCategory }) {
  const { dev: devProjects, creative } = useProjects();
  const creativeProjects = creative.main;
  const [galleryProject, setGalleryProject] = useState(null);
  // Separate from the project so its photos stay on screen while the modal fades out.
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const projectVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  const isCreativeView = activeCategory === "creative";

  if (isCreativeView) {
    return (
      <section id="work" className="work--creative">
        <div className="creative-portfolio">
          <p className="creative-portfolio__eyebrow">CREATIVE PORTFOLIO</p>
          <h2 className="creative-portfolio__title">
            Designs that tell <span>stories</span>
          </h2>
          <p className="creative-portfolio__description">
            A collection of my creative work, from branding and social media to print and video, created to help ideas stand out and connect with people.
          </p>

          <motion.div
            className="creative-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.1,
            }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
          >
            {creativeProjects.map((project, index) => {
              const firstImage = project.hero?.image || project.images?.[0] || "/images/BubbleMachine.png";
              // Projects added from the dashboard have tools instead of types.
              const labels = [project.type, project.tools].find((list) => Array.isArray(list) && list.length);
              const projectTypes = labels || [typeof project.type === "string" && project.type ? project.type : "Creative"];

              return (
                <motion.article
                  key={project.slug || `${project.title}-${index}`}
                  className="creative-card creative-card--clickable"
                  variants={projectVariants}
                  // The View Project button has no handler of its own: its click bubbles up to here.
                  onClick={() => {
                    setGalleryProject(project);
                    setIsGalleryOpen(true);
                  }}
                >
                  <div className="creative-card__index">{String(index + 1).padStart(2, "0")}</div>

                  <div className="creative-card__media">
                    <img src={firstImage} alt={project.title} className="creative-card__image" loading="lazy" decoding="async" />
                    {project.videoLinks?.length ? (
                      <span className="creative-card__play" aria-hidden="true">
                        ▶
                      </span>
                    ) : null}
                  </div>

                  <div className="creative-card__footer">
                    <h3 className="creative-card__title">{project.title}</h3>
                    <button type="button" className="creative-card__button">
                      View Project <span aria-hidden="true">↗</span>
                    </button>
                  </div>

                  <div className="creative-card__types">
                    {projectTypes.map((type) => (
                      <span key={`${project.title}-${type}`} className="creative-card__type">
                        {type}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
          <CreativeShorts videos={creative.shorts} />
          <CreativeLongForm videos={creative.long} />
          <CreativeTools />
        </div>
        {galleryProject ? (
          <PhotoGallery
            key={galleryProject.slug}
            open={isGalleryOpen}
            project={galleryProject}
            onClose={() => setIsGalleryOpen(false)}
          />
        ) : null}
      </section>
    );
  }

  return (
    <section id="work">
      <div className="work-header">
        <div className="work-header-button">
          <h2 className="work-text">Selected Works</h2>
          <Link to="/projects" className="work-main_button">
            Playground {">"}
          </Link>
        </div>

        <p className="header-description">A selection of web projects & automation projects showcasing my development skills, technical problem-solving, and experience. <br /> Disclaimer: Not all projects are included as some of them has NDA and cannot be shared</p>
      </div>

      <motion.div
        className="work-projects"
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.1,
        }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {devProjects.map((project, index) => {
          const title = project.title || project.project_title;
          const description = project.overview || project.description;
          const image = project.hero?.image || project.background;
          const tools = project.technologies || project.tools || [];
          const projectUrl = project.link || "#";
          const cardContent = (
            <>
              <img src={image} alt={project.hero?.alt || title} className="project-img" loading="lazy" decoding="async" />
              <div className="project-content">
                <div className="project-content__top">
                  <h3 className="work-project-title">{title}</h3>
                  {project.category ? <span className="work-project-meta">{project.category}</span> : null}
                </div>
                <p className="work-project-description">{description}</p>

                <div className="techstack-container">
                  {tools.map((tech) => (
                    <span className="tech-button" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </>
          );

          return (
            <motion.div
              className="project-wrapper"
              key={project.slug || `${title}-${index}`}
              variants={projectVariants}
            >
              {project.docs ? (
                <Link
                  to={`/tech/${project.slug}`}
                  className="project"
                  aria-label={`View ${title} documentation`}
                >
                  {cardContent}
                </Link>
              ) : (
                <a
                  href={projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project"
                  aria-label={`Visit ${title}`}
                >
                  {cardContent}
                </a>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}