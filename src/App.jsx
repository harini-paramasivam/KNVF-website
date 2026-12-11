import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import FeedingHopePage from "./components/FeedingHopePage";
import ClassesPage from "./components/ClassesPage";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const FEEDING_HOPE_ROUTES = new Set([
  "/programs/feeding-hope",
  "/feeding-hope",
]);

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (targetPath, sectionId = null) => {
    const normalized = normalizePath(targetPath);
    const nextUrl = sectionId ? `${normalized}#${sectionId}` : normalized;
    if (
      normalizePath(window.location.pathname) !== normalized ||
      window.location.hash !== (sectionId ? `#${sectionId}` : "")
    ) {
      window.history.pushState({}, "", nextUrl);
    }
    setPath(normalized);

    if (sectionId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };

  const isFeedingHope = FEEDING_HOPE_ROUTES.has(path);
  const isClassesPage = path === "/classes";

  return (
    <div className="min-h-screen flex flex-col knvf-gradient text-white">
      <Navbar
        currentPath={path}
        onNavigateHome={() => navigateTo("/")}
        onNavigateSection={(id) => navigateTo("/", id)}
        onNavigateClasses={() => navigateTo("/classes")}
      />

      <div className="flex-1">
        {isFeedingHope ? (
          <FeedingHopePage
            onBackToPrograms={() => navigateTo("/", "programs")}
          />
        ) : isClassesPage ? (
          <ClassesPage />
        ) : (
          <main>
            <Hero onNavigateSection={(id) => navigateTo("/", id)} />
            <About />
            <Programs
              onOpenFeedingHope={() => navigateTo("/programs/feeding-hope")}
            />
            <Gallery />
            <Contact />
          </main>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;
