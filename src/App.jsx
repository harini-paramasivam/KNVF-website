import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import FeedingHopePage from "./components/FeedingHopePage";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const ClassesPage = lazy(() => import("./components/ClassesPage"));

const FEEDING_HOPE_ROUTES = new Set([
  "/programs/feeding-hope",
  "/feeding-hope",
]);

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

function scrollToSectionById(sectionId, behavior = "smooth") {
  if (!sectionId) return;
  let attempts = 0;
  const tryScroll = () => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior });
      return;
    }
    attempts += 1;
    if (attempts < 60) {
      requestAnimationFrame(tryScroll);
    }
  };
  requestAnimationFrame(tryScroll);
}

function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const initialHash = window.location.hash.replace(/^#/, "");
    if (initialHash) {
      scrollToSectionById(initialHash, "auto");
    }

    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setPath(nextPath);
      const nextHash = window.location.hash.replace(/^#/, "");
      if (nextHash) {
        scrollToSectionById(nextHash, "smooth");
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (targetPath, sectionId = null) => {
    const normalized = normalizePath(targetPath);
    const currentNormalized = normalizePath(window.location.pathname);
    const nextUrl = sectionId ? `${normalized}#${sectionId}` : normalized;
    if (
      currentNormalized !== normalized ||
      window.location.hash !== (sectionId ? `#${sectionId}` : "")
    ) {
      window.history.pushState({}, "", nextUrl);
    }
    setPath(normalized);

    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    if (normalized !== currentNormalized) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    // ClassesPage handles its own mount hash scroll once its lazy chunk renders
    if (normalized !== "/classes" || currentNormalized === "/classes") {
      scrollToSectionById(sectionId, "smooth");
    }
  };

  const isFeedingHope = FEEDING_HOPE_ROUTES.has(path);
  const isClassesPage = path === "/classes";

  return (
    <div className="min-h-screen flex flex-col bg-page text-white">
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
          <Suspense
            fallback={
              <main aria-busy="true" className="min-h-[60vh] py-16 px-4 sm:px-6" />
            }
          >
            <ClassesPage />
          </Suspense>
        ) : (
          <main>
            <Hero
              onNavigateRegister={() =>
                navigateTo("/classes", "class-registration")
              }
            />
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
