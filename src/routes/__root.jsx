import { Outlet, createRootRoute, useRouterState } from "@tanstack/react-router";
import "../index.css";
import Footer from "../components/footer.jsx";
import Nav from "../components/nav.jsx";
import ThemeToggle from "../components/theme-toggle.jsx";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  // The admin dashboard is a separate tool, not part of the public site's chrome.
  const isAdmin = useRouterState({ select: (state) => state.location.pathname.startsWith("/admin") });

  if (isAdmin) {
    return <Outlet />;
  }

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Fixed layer instead of background-attachment: fixed, which forces a full repaint on every scroll frame */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          backgroundImage: "var(--bg-gradient)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav/>
        <Outlet />
        <Footer/>
        <ThemeToggle />
      </div>
    </div>
  );
}
