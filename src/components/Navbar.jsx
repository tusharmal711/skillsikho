import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown, LaptopMinimal } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Courses", href: "#courses" },
  {
    label: "IT Solutions",
    href: "#it-solutions",
    dropdown: [
      { label: "Babsa / Protishthan", href: "#it-solutions" },
      { label: "E-commerce", href: "#it-solutions" },
      { label: "Portfolio", href: "#it-solutions" },
      { label: "Support & Maintenance", href: "#it-solutions" },
    ],
  },
  { label: "Spoken English", href: "#courses" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0a1440]">
            <LaptopMinimal className="text-blue-400" size={22} />
          </span>
          <span className="leading-tight">
            <span className="block text-xl font-extrabold tracking-tight text-slate-900">
              Skill<span className="text-blue-600">Sikho</span>
            </span>
            <span className="block text-[10px] font-semibold tracking-[0.15em] text-slate-500">
              IT SOLUTIONS &amp; ACADEMY
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) =>
            link.dropdown ? (
              <li key={link.label} className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen((o) => !o)}
                  className={`flex items-center gap-1 text-[15px] font-medium transition-colors hover:text-blue-600 ${
                    active === link.label ? "text-blue-600" : "text-slate-700"
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    size={15}
                    className={`transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {dropdownOpen && (
                  <ul className="absolute left-1/2 top-full mt-3 w-56 -translate-x-1/2 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
                    {link.dropdown.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={() => setDropdownOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setActive(link.label)}
                  className={`relative text-[15px] font-medium transition-colors hover:text-blue-600 ${
                    active === link.label ? "text-blue-600" : "text-slate-700"
                  }`}
                >
                  {link.label}
                  {active === link.label && (
                    <span className="absolute -bottom-[18px] left-0 h-[2px] w-full bg-blue-600" />
                  )}
                </a>
              </li>
            )
          )}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 lg:inline-block"
        >
          Enquire Now
        </a>

        {/* Mobile toggle */}
        <button
          className="text-slate-800 lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 lg:hidden">
          <ul className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => {
                    setActive(link.label);
                    setMobileOpen(false);
                  }}
                  className="block rounded-lg px-2 py-2.5 text-[15px] font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                >
                  {link.label}
                </a>
                {link.dropdown && (
                  <ul className="ml-4 flex flex-col gap-1 border-l border-slate-100 pl-3">
                    {link.dropdown.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-1.5 text-sm text-slate-500 hover:text-blue-600"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-lg bg-blue-600 px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              Enquire Now
            </a>
          </ul>
        </div>
      )}
    </header>
  );
}
