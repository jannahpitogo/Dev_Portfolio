-- Projects shown on the public site. Fields that differ per type live in `data` (JSON).
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL CHECK (category IN ('dev', 'creative')),
  section TEXT NOT NULL CHECK (section IN ('main', 'shorts', 'long')),
  title TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  data TEXT NOT NULL CHECK (json_valid(data)),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS projects_listing ON projects (category, section, sort_order);

-- Failed admin logins, for rate limiting. ts is a Unix time in milliseconds.
CREATE TABLE IF NOT EXISTS login_attempts (
  ip TEXT NOT NULL,
  ts INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS login_attempts_ip_ts ON login_attempts (ip, ts);
