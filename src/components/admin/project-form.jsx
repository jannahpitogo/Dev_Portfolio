import { useState } from "react";
import { api, uploadImage } from "./api.js";
import { FIELDS, suggestSlug, toFormState, toPayload } from "./fields.js";

function ImageInput({ id, value, onChange, onError }) {
  const [busy, setBusy] = useState(false);

  async function pick(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      onError(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-image">
      {value ? <img src={value} alt="" className="admin-image__preview" /> : <div className="admin-image__empty">No image</div>}
      <div className="admin-image__controls">
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Upload, or paste an https:// URL"
        />
        <label className="admin-btn">
          {busy ? "Uploading..." : "Upload"}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" onChange={pick} disabled={busy} hidden />
        </label>
      </div>
    </div>
  );
}

function GalleryInput({ value, onChange, onError }) {
  const update = (index, src) => onChange(value.map((item, i) => (i === index ? src : item)));
  const remove = (index) => onChange(value.filter((_, i) => i !== index));
  const move = (index, offset) => {
    const next = [...value];
    [next[index], next[index + offset]] = [next[index + offset], next[index]];
    onChange(next);
  };

  return (
    <div className="admin-gallery">
      {value.map((src, index) => (
        <div className="admin-gallery__item" key={index}>
          <ImageInput value={src} onChange={(v) => update(index, v)} onError={onError} />
          <div className="admin-gallery__actions">
            <button type="button" className="admin-btn admin-btn--small" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Move up">
              ↑
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--small"
              onClick={() => move(index, 1)}
              disabled={index === value.length - 1}
              aria-label="Move down"
            >
              ↓
            </button>
            <button type="button" className="admin-btn admin-btn--small admin-btn--danger" onClick={() => remove(index)}>
              Remove
            </button>
          </div>
        </div>
      ))}
      <button type="button" className="admin-btn" onClick={() => onChange([...value, ""])}>
        + Add image
      </button>
    </div>
  );
}

// Create (no `project`) or edit one project of the given category/section.
export default function ProjectForm({ category, section, project, onSaved, onCancel, onUnauthorized }) {
  const fields = FIELDS[`${category}/${section}`];
  const isNew = !project;
  const [state, setState] = useState(() => toFormState(fields, project && { ...project.data, slug: project.slug }));
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const slug = slugTouched ? state.slug : suggestSlug(section, state);

  const set = (name, value) => setState((prev) => ({ ...prev, [name]: value }));

  const handleError = (err) => {
    if (err.status === 401) onUnauthorized();
    else setError(err.message);
  };

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const body = toPayload(fields, { ...state, slug });
      const result = isNew
        ? await api("/api/admin/projects", { method: "POST", body: { ...body, category, section } })
        : await api(`/api/admin/projects/${project.id}`, { method: "PUT", body });
      onSaved(result.project);
    } catch (err) {
      handleError(err);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="admin-card admin-form" onSubmit={submit}>
      <h2 className="admin-subtitle">{isNew ? "New project" : `Edit: ${project.title}`}</h2>

      {error ? (
        <p className="admin-error" role="alert">
          {error}
        </p>
      ) : null}

      {fields.map((field) => {
        const id = `field-${field.name}`;
        const common = {
          id,
          value: state[field.name],
          onChange: (e) => set(field.name, e.target.value),
          placeholder: field.placeholder,
          required: field.required,
        };

        let input;
        if (field.kind === "image") {
          input = <ImageInput id={id} value={state[field.name]} onChange={(v) => set(field.name, v)} onError={handleError} />;
        } else if (field.kind === "images") {
          input = <GalleryInput value={state[field.name]} onChange={(v) => set(field.name, v)} onError={handleError} />;
        } else if (field.kind === "textarea" || field.kind === "lines") {
          input = <textarea rows={field.rows || 4} {...common} />;
        } else {
          input = <input type={field.kind === "url" ? "url" : "text"} {...common} />;
        }

        return (
          <div className="admin-field" key={field.name}>
            <label className="admin-field__label" htmlFor={field.kind === "images" ? undefined : id}>
              {field.label}
              {field.required ? " *" : ""}
            </label>
            {input}
          </div>
        );
      })}

      <div className="admin-field">
        <label className="admin-field__label" htmlFor="field-slug">
          Slug *
        </label>
        <input
          id="field-slug"
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            set("slug", e.target.value);
          }}
          pattern="[a-z0-9\-]{1,80}"
          required
        />
        <span className="admin-hint">
          Lowercase letters, numbers and hyphens. Used in the page address
          {category === "dev" ? " (/tech/slug, only for projects with docs)" : section === "main" ? " (/slug)" : ""}.
        </span>
      </div>

      <div className="admin-form__actions">
        <button type="button" className="admin-btn" onClick={onCancel} disabled={busy}>
          Cancel
        </button>
        <button type="submit" className="admin-btn admin-btn--primary" disabled={busy}>
          {busy ? "Saving..." : isNew ? "Create project" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
