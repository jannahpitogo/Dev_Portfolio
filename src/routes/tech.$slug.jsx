import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { loadProjects } from '../lib/projects.js'

export const Route = createFileRoute('/tech/$slug')({
  loader: async ({ params }) => {
    const { dev } = await loadProjects()
    const project = dev.find((item) => item.slug === params.slug)
    // Only dev projects with written docs have a page; the rest link out.
    if (!project?.docs) throw notFound()
    return project
  },
  component: TechProjectDocs,
  notFoundComponent: TechProjectNotFound,
})

function TechProjectNotFound() {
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

function TechProjectDocs() {
  const project = Route.useLoaderData()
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
        </header>

        {project.pageImage || project.hero?.image ? (
          <div className="project-case-study__gallery">
            <figure className="project-case-study__hero">
              <img src={project.pageImage || project.hero.image} alt={project.hero?.alt || project.title} />
            </figure>
          </div>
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

              {section.items?.length ? (
                <ul className="project-case-study__list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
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
