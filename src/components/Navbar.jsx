export default function Navbar({ onNavigateHome, onNavigateSection }) {
  const navItems = [
    { label: "About", target: "about" },
    { label: "Amma", target: "amma" },
    { label: "Programs", target: "programs" },
    { label: "Gallery", target: "gallery" },
    { label: "Contact", target: "contact" },
  ];

  return (
    <header className="w-full bg-black/30 backdrop-blur-md border-b border-white/10">
      <nav
        aria-label="Primary"
        className="max-w-6xl mx-auto px-5 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5"
      >
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="text-xl font-bold tracking-wider text-white/75 hover:text-white transition w-fit"
        >
          KNVF
        </a>

        <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-8 text-[13px] sm:text-sm font-medium text-white/95">
          {navItems.map((item) => (
            <a
              key={item.target}
              href={`/#${item.target}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(item.target);
              }}
              className="hover:text-amber-200 transition whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
