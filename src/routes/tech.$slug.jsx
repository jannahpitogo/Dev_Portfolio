import { createFileRoute, Link } from '@tanstack/react-router'
import projectsTech from '../data/projects_tech.json'

export const Route = createFileRoute('/tech/$slug')({
  component: TechProjectDocs,
})

function TechProjectDocs() {
  const { slug } = Route.useParams()
  const project = projectsTech.find((item) => item.slug === slug)

  if (!project || !project.docs) {
    return (
      <section className="project-case-study project-case-study--empty">
        <div className="project-case-study__wrap">
          <Link to="/" hash="work" className="project-case-study__back">
            ← Back to Home
          </Link>
          <p>Project not found.</p>
        </div>
      </section>
    )
  }

  const { docs } = project

  return (
    <article className="project-case-study">
      <div className="project-case-study__wrap">
        <header className="project-case-study__header">
          <Link to="/" hash="work" className="project-case-study__back">
            ← Back to Projects
          </Link>

          <div className="project-case-study__meta">
            <span className="project-case-study__eyebrow">{project.category}</span>
          </div>

          <h1 className="project-case-study__title">{project.title}</h1>
          <p className="project-case-study__lede">{project.overview}</p>
        </header>

        {project.hero?.image ? (
          <div className="project-case-study__gallery">
            <figure className="project-case-study__hero">
              <img src={project.hero.image} alt={project.hero.alt || project.title} />
            </figure>
          </div>
        ) : null}

        {project.technologies?.length ? (
          <section className="project-case-study__section">
            <div className="project-case-study__label">TOOLS</div>
            <div className="project-case-study__tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="project-case-study__tag">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        <div className="project-case-study__content">
          {docs.sections?.map((section) => (
            <section key={section.title} className="project-case-study__section">
              <div className="project-case-study__label">{section.title}</div>

              {section.paragraphs?.map((text, index) => (
                <p key={`p-${index}`}>{text}</p>
              ))}

              {section.steps?.length ? (
                <ol className="project-case-study__list">
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              ) : null}

              {section.code ? (
                <pre className="project-case-study__code-block">
                  <code>{section.code}</code>
                </pre>
              ) : null}
            </section>
          ))}

          {docs.repo ? (
            <section className="project-case-study__section">
              <div className="project-case-study__label">Source</div>
              <p>
                <a href={docs.repo} target="_blank" rel="noopener noreferrer">
                  View source code ↗
                </a>
              </p>
            </section>
          ) : null}
        </div>

        <Link to="/" hash="work" className="project-case-study__back">
          ← Back to Projects
        </Link>
      </div>
    </article>
  )
}
