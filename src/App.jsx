import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Programs from "./components/Programs";
import FeedingHopePage from "./components/FeedingHopePage";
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

  return (
    <div className="min-h-screen flex flex-col knvf-gradient text-white">
      <Navbar
        onNavigateHome={() => navigateTo("/")}
        onNavigateSection={(id) => navigateTo("/", id)}
      />

      <div className="flex-1">
        {isFeedingHope ? (
          <FeedingHopePage
            onBackToPrograms={() => navigateTo("/", "programs")}
          />
        ) : (
          <main>
            <Hero onNavigateSection={(id) => navigateTo("/", id)} />
            <About />
            <Programs
              onOpenFeedingHope={() => navigateTo("/programs/feeding-hope")}
            />
            <section id="gallery" className="py-12 sm:py-16 px-5">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl sm:text-3xl font-bold text-center text-white mb-8">
                  Gallery
                </h2>
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="overflow-hidden rounded-2xl bg-white/12 border border-white/25 p-3 shadow-lg">
                    <img
                      src="/Amma.jpeg"
                      alt="Dhayavu Prabhavathi Amma"
                      className="w-full h-56 object-cover rounded-xl"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-white/12 border border-white/25 p-3 shadow-lg">
                    <img
                      src="/feeding-hope-banner.png"
                      alt="Annadhanam - Feeding Hope"
                      className="w-full h-56 object-cover rounded-xl"
                    />
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-white/12 border border-white/25 p-3 shadow-lg">
                    <img
                      src="/vallalar.png"
                      alt="Arutprakasa Vallalar"
                      className="w-full h-56 object-contain bg-[#1a1816] rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </section>
            <Contact />
          </main>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;
