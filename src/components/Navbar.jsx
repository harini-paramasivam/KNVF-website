import { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar({
  currentPath = "/",
  onNavigateHome,
  onNavigateSection,
  onNavigateClasses,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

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

    const closeMenu = (restoreFocus = false) => {
      setMobileMenuOpen(false);
      if (restoreFocus) {
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
      }
    };

    const handlePointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        closeMenu(false);
      }
    };

    const mql = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (e) => {
      if (e.matches) closeMenu(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) closeMenu(false);
    };

    window.addEventListener("keydown", handleEsc);
    document.addEventListener("pointerdown", handlePointerDown);
    mql.addEventListener("change", handleMediaChange);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.removeEventListener("pointerdown", handlePointerDown);
      mql.removeEventListener("change", handleMediaChange);
      window.removeEventListener("resize", handleResize);
    };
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
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full h-[72px] md:h-[80px] bg-[#8c440f] border-b border-white/15 shadow-sm"
    >
      <nav
        aria-label="Primary"
        className="w-full px-4 sm:px-6 h-full flex items-center justify-between gap-4"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            onNavigateHome();
          }}
          className="inline-flex items-center gap-2 sm:gap-3 min-h-[44px] min-w-0 shrink focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#8c440f] rounded-md"
        >
          <img
            src="/knvf-logo.webp"
            srcSet="/knvf-logo-160.webp 160w, /knvf-logo.webp 490w"
            sizes="(min-width: 768px) 60px, 48px"
            width={490}
            height={524}
            loading="eager"
            fetchPriority="high"
            alt=""
            className="h-[46px] sm:h-[52px] md:h-[58px] w-auto object-contain block shrink-0"
          />
          <span className="font-bold text-white tracking-tight leading-tight text-[13.5px] min-[400px]:text-[15px] sm:text-lg md:text-base lg:text-xl truncate">
            Karunai Neri Valar Foundation
          </span>
        </a>

        {/* Desktop & Tablet Navigation */}
        <div className="hidden md:flex items-center md:gap-2.5 lg:gap-7 md:mr-2 lg:mr-10 xl:mr-24 text-[13px] lg:text-sm font-medium text-white shrink-0">
          {navItems.map((item) =>
            item.isClasses ? (
              <a
                key="classes"
                href={item.href}
                onClick={(e) => handleItemClick(e, item)}
                aria-current={isClassesPage ? "page" : undefined}
                className={`inline-flex items-center min-h-[44px] whitespace-nowrap px-3 lg:px-4 py-2 rounded-full transition focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#8c440f] ${
                  isClassesPage
                    ? "bg-brand-light text-ink font-semibold shadow-xs"
                    : "hover:text-[#f8e3bd]"
                }`}
              >
                {item.label}
              </a>
            ) : (
              <a
                key={item.target}
                href={`/#${item.target}`}
                onClick={(e) => handleItemClick(e, item)}
                className="inline-flex items-center min-h-[44px] whitespace-nowrap px-1.5 lg:px-2 py-2 hover:text-[#f8e3bd] transition focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#8c440f] rounded-md"
              >
                {item.label}
              </a>
            )
          )}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/30 bg-[#7d3c0d] text-white hover:bg-[#6d330a] transition cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light focus-visible:ring-offset-2 focus-visible:ring-offset-[#8c440f]"
        >
          {mobileMenuOpen ? <FaTimes className="text-lg" aria-hidden="true" /> : <FaBars className="text-lg" aria-hidden="true" />}
        </button>
      </nav>

      {/* Overlay Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden absolute top-full inset-x-0 z-50 border-t border-white/20 bg-[#7d3c0d] px-4 py-4 shadow-2xl"
        >
          <div className="max-w-6xl mx-auto flex flex-col gap-1.5 text-sm font-medium text-white">
            {navItems.map((item) =>
              item.isClasses ? (
                <a
                  key="classes"
                  href={item.href}
                  onClick={(e) => handleItemClick(e, item)}
                  aria-current={isClassesPage ? "page" : undefined}
                  className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-xl transition focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light ${
                    isClassesPage
                      ? "bg-brand-light text-ink font-semibold"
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
                  className="min-h-[44px] flex items-center px-4 py-2.5 rounded-xl hover:bg-white/10 transition focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand-light"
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
