import { useCallback, useEffect, useState } from "react";
import { refreshProjects } from "../../lib/projects.js";
import { getYouTubeVideoId } from "../../lib/youtube.js";
import { api } from "./api.js";
import ProjectForm from "./project-form.jsx";

const CATEGORIES = [
  { id: "dev", label: "Dev" },
  { id: "creative", label: "Creative" },
];

const CREATIVE_SECTIONS = [
  { id: "main", label: "Main" },
  { id: "shorts", label: "Shorts" },
  { id: "long", label: "Long form" },
];

function thumbnail(project) {
  const videoId = getYouTubeVideoId(project.data.url || "");
  if (videoId) return `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
  return project.data.hero?.image || project.data.images?.[0] || null;
}

export default function Dashboard({ onLoggedOut }) {
  const [category, setCategory] = useState("dev");
  const [section, setSection] = useState("main");
  const [projects, setProjects] = useState(null);
  const [editing, setEditing] = useState(null); // null | "new" | project
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleError = useCallback(
    (err) => {
      if (err.status === 401) onLoggedOut();
      else setError(err.message);
    },
    [onLoggedOut],
  );

  // Bumped after every save or delete to fetch the list again.
  const [version, setVersion] = useState(0);
  const reload = () => {
    refreshProjects();
    setVersion((v) => v + 1);
  };

  useEffect(() => {
    let active = true;
    api("/api/admin/projects")
      .then(({ projects }) => active && setProjects(projects))
      .catch((err) => active && handleError(err));
    return () => {
      active = false;
    };
  }, [version, handleError]);

  const switchTo = (nextCategory, nextSection) => {
    setCategory(nextCategory);
    setSection(nextSection);
    setEditing(null);
    setError("");
    setNotice("");
  };

  async function logout() {
    try {
      await api("/api/auth/logout", { method: "POST" });
    } finally {
      onLoggedOut();
    }
  }

  async function remove(project) {
    if (!window.confirm(`Delete "${project.title}"? Its uploaded images are deleted too. This cannot be undone.`)) return;
    setError("");
    try {
      await api(`/api/admin/projects/${project.id}`, { method: "DELETE" });
      setNotice(`Deleted "${project.title}".`);
      reload();
    } catch (err) {
      handleError(err);
    }
  }

  function saved(project) {
    setEditing(null);
    setNotice(`Saved "${project.title}". The public site shows it within a minute.`);
    reload();
  }

  const visible = (projects || []).filter((p) => p.category === category && p.section === section);

  return (
    <main className="admin">
      <header className="admin-header">
        <h1 className="admin-title">Portfolio admin</h1>
        <div className="admin-header__actions">
          <a href="/" className="admin-btn" target="_blank" rel="noopener noreferrer">
            View site ↗
          </a>
          <button type="button" className="admin-btn" onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <nav className="admin-tabs" aria-label="Category">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`admin-tab ${category === c.id ? "admin-tab--active" : ""}`}
            aria-pressed={category === c.id}
            onClick={() => switchTo(c.id, "main")}
          >
            {c.label}
          </button>
        ))}
      </nav>

      {category === "creative" ? (
        <nav className="admin-tabs admin-tabs--sub" aria-label="Creative section">
          {CREATIVE_SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`admin-tab ${section === s.id ? "admin-tab--active" : ""}`}
              aria-pressed={section === s.id}
              onClick={() => switchTo("creative", s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
      ) : null}

      {notice ? <p className="admin-notice">{notice}</p> : null}
      {error ? (
        <p className="admin-error" role="alert">
          {error}
        </p>
      ) : null}

      {editing ? (
        <ProjectForm
          key={`${category}/${section}/${editing === "new" ? "new" : editing.id}`}
          category={category}
          section={section}
          project={editing === "new" ? null : editing}
          onSaved={saved}
          onCancel={() => setEditing(null)}
          onUnauthorized={onLoggedOut}
        />
      ) : (
        <section className="admin-card">
          <div className="admin-list__head">
            <h2 className="admin-subtitle">
              {visible.length} {visible.length === 1 ? "project" : "projects"}
            </h2>
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              onClick={() => {
                setNotice("");
                setEditing("new");
              }}
            >
              + Add project
            </button>
          </div>

          {projects === null ? (
            <p className="admin-hint">Loading...</p>
          ) : visible.length === 0 ? (
            <p className="admin-hint">Nothing here yet.</p>
          ) : (
            <ul className="admin-list">
              {visible.map((project) => {
                const thumb = thumbnail(project);
                return (
                  <li key={project.id} className="admin-list__item">
                    {thumb ? <img src={thumb} alt="" className="admin-list__thumb" loading="lazy" /> : <div className="admin-list__thumb" />}
                    <div className="admin-list__text">
                      <strong>{project.title}</strong>
                      <span className="admin-hint">{project.slug}</span>
                    </div>
                    <div className="admin-list__actions">
                      <button
                        type="button"
                        className="admin-btn admin-btn--small"
                        onClick={() => {
                          setNotice("");
                          setEditing(project);
                        }}
                      >
                        Edit
                      </button>
                      <button type="button" className="admin-btn admin-btn--small admin-btn--danger" onClick={() => remove(project)}>
                        Delete
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
