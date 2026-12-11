import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar({
  currentPath = "/",
  onNavigateHome,
  onNavigateSection,
  onNavigateClasses,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "About", target: "about" },
    { label: "Amma", target: "amma" },
    { label: "Programs", target: "programs" },
    { label: "Classes", href: "/classes", isClasses: true },
    { label: "Gallery", target: "gallery" },
    { label: "Contact", target: "contact" },
  ];

  const isClassesPage = currentPath === "/classes";

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileMenuOpen]);

  const handleItemClick = (e, item) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (item.isClasses) {
      onNavigateClasses();
    } else {
      onNavigateSection(item.target);
    }
  };

  return (
    <header className="w-full bg-black/30 backdrop-blur-md border-b border-white/10">
      <nav
        aria-label="Primary"
        className="w-full px-4 sm:px-6 lg:px-8 h-[80px] sm:h-[84px] flex items-center justify-between gap-4"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          aria-label="Karunai Neri Valar Foundation Home"
          className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 rounded-md"
        >
          <img
            src="/knvf-logo.png"
            alt="Karunai Neri Valar Foundation Official Logo"
            className="h-[58px] sm:h-[64px] w-auto object-contain block"
          />
        </a>

        {/* Desktop & Tablet Navigation */}
        <div className="hidden md:flex items-center md:gap-6 lg:gap-8 text-sm font-medium text-white/95">
          {navItems.map((item) =>
            item.isClasses ? (
              <a
                key="classes"
                href={item.href}
                onClick={(e) => handleItemClick(e, item)}
                aria-current={isClassesPage ? "page" : undefined}
                className={`inline-flex items-center whitespace-nowrap px-3.5 py-1.5 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 ${
                  isClassesPage
                    ? "bg-[#f0a64d] text-[#1f1812] font-semibold shadow-xs"
                    : "hover:text-amber-200"
                }`}
              >
                {item.label}
              </a>
            ) : (
              <a
                key={item.target}
                href={`/#${item.target}`}
                onClick={(e) => handleItemClick(e, item)}
                className="inline-flex items-center whitespace-nowrap py-1 hover:text-amber-200 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 rounded"
              >
                {item.label}
              </a>
            )
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
        >
          {mobileMenuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
        </button>
      </nav>

      {/* Expandable Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-white/15 bg-black/45 backdrop-blur-md px-5 py-4"
        >
          <div className="max-w-[1200px] mx-auto flex flex-col gap-2 text-sm font-medium text-white">
            {navItems.map((item) =>
              item.isClasses ? (
                <a
                  key="classes"
                  href={item.href}
                  onClick={(e) => handleItemClick(e, item)}
                  aria-current={isClassesPage ? "page" : undefined}
                  className={`px-3.5 py-2.5 rounded-xl transition ${
                    isClassesPage
                      ? "bg-[#f0a64d] text-[#1f1812] font-semibold"
                      : "hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <a
                  key={item.target}
                  href={`/#${item.target}`}
                  onClick={(e) => handleItemClick(e, item)}
                  className="px-3.5 py-2.5 rounded-xl hover:bg-white/10 transition"
                >
                  {item.label}
                </a>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}
