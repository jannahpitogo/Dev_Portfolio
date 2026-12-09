import { useEffect, useSyncExternalStore } from "react";
import devProjects from "../data/projects_tech.json";
import creativeProjects from "../data/projects_creative.json";
import videos from "../data/videos.json";

// Bundled copy: shown instantly on first paint, and kept if the API is down.
const bundled = {
  dev: devProjects,
  creative: { main: creativeProjects, shorts: videos.shorts, long: videos.long },
};

const API_TIMEOUT_MS = 4000;

let current = bundled;
let request = null;
const listeners = new Set();

const isList = Array.isArray;
const isValid = (d) =>
  d && isList(d.dev) && d.creative && isList(d.creative.main) && isList(d.creative.shorts) && isList(d.creative.long);

// Fetches /api/projects once per page load (call refreshProjects() to fetch again).
// Always resolves, with the newest data available.
export function loadProjects() {
  if (!request) {
    request = fetch("/api/projects", { signal: AbortSignal.timeout(API_TIMEOUT_MS) })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isValid(data)) {
          current = data;
          listeners.forEach((notify) => notify());
        }
      })
      .catch(() => {})
      .then(() => current);
  }
  return request;
}

export function refreshProjects() {
  request = null;
  return loadProjects();
}

const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};
const getSnapshot = () => current;

// { dev, creative: { main, shorts, long } }
export function useProjects() {
  useEffect(() => {
    loadProjects();
  }, []);
  return useSyncExternalStore(subscribe, getSnapshot);
}
