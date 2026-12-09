import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { loadProjects } from '../lib/projects.js'

export const Route = createFileRoute('/$slug')({
  loader: async ({ params }) => {
    const { creative } = await loadProjects()
    const project = creative.main.find((item) => item.slug === params.slug)
    if (!project) throw notFound()
    return project
  },
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
})

function ProjectNotFound() {
  return (
    <section className="project-case-study project-case-study--empty">
      <div className="project-case-study__wrap">
        <Link to="/" className="project-case-study__back">
          ← Back to Home
        </Link>
        <p>Project not found.</p>
      </div>
    </section>
  )
}

function ProjectPage() {
  const project = Route.useLoaderData()

  return (
    <article className="project-case-study">
      <div className="project-case-study__wrap">
        <header className="project-case-study__header">
          <Link
            to="/?category=creative"
            hash="work"
            className="project-case-study__back"
          >
            ← Back to Projects
          </Link>

          <div className="project-case-study__meta">
            <span className="project-case-study__eyebrow">{project.category}</span>
          </div>

          <h1 className="project-case-study__title">{project.title}</h1>
          {project.hero?.description ? <p className="project-case-study__lede">{project.hero.description}</p> : null}
        </header>

        <div className="project-case-study__gallery">
          <figure className="project-case-study__hero">
            <img src={project.hero?.image} alt={project.hero?.alt || project.title} />
          </figure>

          {(project.images?.length) ? (
            <div className="project-case-study__mini-gallery">
              {project.images.slice(0, 5).map((image, index) => (
                <figure key={`${image}-${index}`} className="project-case-study__mini-item">
                  <img src={image} alt={`${project.title} detail ${index + 1}`} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
          ) : null}
        </div>

        {project.tools?.length || project.type?.length ? (
          <section className="project-case-study__section">
            {project.tools?.length ? (
              <>
                <div className="project-case-study__label">TOOLS</div>
                <div className="project-case-study__tags">
                  {project.tools.map((tech) => (
                    <span key={tech} className="project-case-study__tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            ) : null}
            {project.type?.length ? (
              <>
                <div className="project-case-study__label">TYPE</div>
                <div className="project-case-study__tags">
                  {project.type.map((tech) => (
                    <span key={tech} className="project-case-study__tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </>
            ) : null}
          </section>
        ) : null}

        <div className="project-case-study__content">
          {project.overview ? (
            <section className="project-case-study__section">
              <div className="project-case-study__label">Overview</div>
              <p>{project.overview}</p>
            </section>
          ) : null}

          {project.problem || project.solution ? (
            <section className="project-case-study__section project-case-study__section--split">
              <div>
                <div className="project-case-study__label">Problem</div>
                <p>{project.problem}</p>
              </div>
              <div>
                <div className="project-case-study__label">Solution</div>
                <p>{project.solution}</p>
              </div>
            </section>
          ) : null}

          {project.process?.length ? (
            <section className="project-case-study__section">
              <div className="project-case-study__label">Process</div>
              <ol className="project-case-study__list">
                {project.process.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
          ) : null}

          {project.outcome ? (
            <section className="project-case-study__section">
              <div className="project-case-study__label">Outcome</div>
              <p>{project.outcome}</p>
            </section>
          ) : null}
        </div>

        <Link
          to="/?category=creative"
          hash="work"
          className="project-case-study__back">
          ← Back to Projects
        </Link>
      </div>
    </article>
  )
}
