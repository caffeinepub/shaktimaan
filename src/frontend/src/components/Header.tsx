import { Link, useLocation } from "@tanstack/react-router";
import { Menu, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface HeaderProps {
  theme?: "home" | "business";
  onPathChange?: () => void;
}

export default function Header({ theme = "home", onPathChange }: HeaderProps) {
  const { t, language, setLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, identity } = useInternetIdentity();
  useLocation();

  const navLinks = [
    {
      label: t.nav.home,
      href: theme === "home" ? "/home-services" : "/business",
    },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.contact, href: "#contact" },
    { label: t.nav.admin, href: "/admin" },
  ];

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        backgroundColor: "oklch(0.09 0 0)",
        borderColor: "oklch(0.18 0 0)",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            onClick={onPathChange}
            data-ocid="nav.link"
          >
            <div
              className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2"
              style={{ borderColor: "oklch(0.855 0.19 88)" }}
            >
              <img
                src="/assets/1775468488250-019d628e-77a6-71e5-bd10-e96591f71945.png"
                className="w-full h-full object-cover"
                alt="Shaktimaan"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs font-semibold uppercase tracking-widest transition-colors duration-200 text-gray-400 hover:text-white"
                activeProps={{ style: { color: "oklch(0.855 0.19 88)" } }}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <div
              className="flex items-center gap-0.5 rounded-full p-0.5"
              style={{ border: "1px solid oklch(0.3 0 0)" }}
            >
              <button
                type="button"
                onClick={() => setLanguage("hi")}
                className="px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200"
                style={{
                  backgroundColor:
                    language === "hi" ? "oklch(0.855 0.19 88)" : "transparent",
                  color:
                    language === "hi" ? "oklch(0.09 0 0)" : "oklch(0.55 0 0)",
                }}
                data-ocid="nav.toggle"
              >
                हि
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className="px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200"
                style={{
                  backgroundColor:
                    language === "en" ? "oklch(0.855 0.19 88)" : "transparent",
                  color:
                    language === "en" ? "oklch(0.09 0 0)" : "oklch(0.55 0 0)",
                }}
                data-ocid="nav.toggle"
              >
                EN
              </button>
            </div>

            {/* Book Now CTA */}
            <button
              type="button"
              className="btn-yellow hidden md:inline-flex items-center gap-1.5 text-xs px-4 py-2"
              onClick={() => {
                document
                  .getElementById("booking")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              data-ocid="nav.button"
            >
              {t.nav.bookNow}
            </button>

            {/* Auth button */}
            <button
              type="button"
              onClick={() => (identity ? clear() : login())}
              className="hidden md:flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200"
              style={{
                border: "1px solid oklch(0.25 0 0)",
                color: "oklch(0.65 0 0)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color =
                  "oklch(1 0 0)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.4 0 0)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color =
                  "oklch(0.65 0 0)";
                (e.currentTarget as HTMLButtonElement).style.borderColor =
                  "oklch(0.25 0 0)";
              }}
              data-ocid="nav.button"
            >
              <User size={14} />
              {identity ? t.nav.logout : t.nav.login}
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden transition-colors duration-200"
              style={{ color: "oklch(0.65 0 0)" }}
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
              data-ocid="nav.button"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden border-t"
            style={{
              backgroundColor: "oklch(0.11 0 0)",
              borderColor: "oklch(0.18 0 0)",
            }}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm font-semibold uppercase tracking-widest transition-colors duration-200"
                  style={{ color: "oklch(0.65 0 0)" }}
                  activeProps={{ style: { color: "oklch(0.855 0.19 88)" } }}
                  onClick={() => setMobileOpen(false)}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                className="btn-yellow text-sm text-center"
                onClick={() => {
                  setMobileOpen(false);
                  document
                    .getElementById("booking")
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                data-ocid="nav.button"
              >
                {t.nav.bookNow}
              </button>
              <button
                type="button"
                onClick={() => (identity ? clear() : login())}
                className="text-left text-sm font-semibold uppercase tracking-widest"
                style={{ color: "oklch(0.55 0 0)" }}
                data-ocid="nav.button"
              >
                {identity ? t.nav.logout : t.nav.login}
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
