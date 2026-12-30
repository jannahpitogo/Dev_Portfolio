import { createFileRoute } from "@tanstack/react-router";
import About from "../components/about.jsx";
import Hero from "../components/hero.jsx";
import AdminSkills from "../components/admin-skills.jsx";
import Work from "../components/work.jsx";
import Contact from "../components/contact.jsx";
import { Experiences } from "../components/experiences.jsx";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: Home,
  validateSearch: (search) => ({
    category: search.category === "creative" ? "creative" : "dev",
  }),
});

export default function Home() {
  const search = Route.useSearch();
  const [activeCategory, setActiveCategory] = useState(search.category ?? "dev");
  const [syncedCategory, setSyncedCategory] = useState(search.category);

  // Follow the URL when ?category= changes (adjusting state during render, not in an effect).
  if (search.category !== syncedCategory) {
    setSyncedCategory(search.category);
    setActiveCategory(search.category ?? "dev");
  }

  useEffect(() => {
    sessionStorage.setItem("portfolio-category", search.category ?? "dev");
  }, [search.category]);

  useEffect(() => {
    if (window.location.hash !== "#work") {
      return;
    }

    const workSection = document.getElementById("work");

    if (workSection) {
      const offset = 90;
      const top = workSection.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
  }, [search.category]);

  return (
    <main>
      <Hero activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <AdminSkills activeCategory={activeCategory} />
      <Work activeCategory={activeCategory} />
      <Experiences activeCategory={activeCategory}></Experiences>
      <About activeCategory={activeCategory} />
      <Contact />
    </main>
  );
}
