import { Link, useLocation } from "@tanstack/react-router";
import { Activity, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { to: "/" as const, label: "Home", searchFn: () => ({ reset: 0 }) },
  { to: "/about" as const, label: "About", searchFn: undefined },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-card">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            search={() => ({ reset: 0 })}
            className="flex items-center gap-2 group"
            data-ocid="header.logo_link"
          >
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-card">
              <Activity
                className="w-5 h-5 text-primary-foreground"
                strokeWidth={2.5}
              />
            </div>
            <div>
              <span className="font-display font-bold text-lg leading-none text-foreground">
                DermaScan
              </span>
              <span className="font-display font-bold text-lg leading-none text-primary">
                {" "}
                Kenya
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                {...(link.searchFn ? { search: link.searchFn } : {})}
                data-ocid={`header.nav_${link.label.toLowerCase()}_link`}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                  location.pathname === link.to
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            data-ocid="header.mobile_menu_toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav
            className="md:hidden border-t border-border bg-card px-4 py-3 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                {...(link.searchFn ? { search: link.searchFn } : {})}
                onClick={() => setMobileOpen(false)}
                data-ocid={`header.mobile_nav_${link.label.toLowerCase()}_link`}
                className={`px-4 py-3 rounded-md text-sm font-medium transition-smooth ${
                  location.pathname === link.to
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Main content — offset for fixed header */}
      <main className="flex-1 pt-16">{children}</main>

      {/* Footer */}
      <footer className="bg-muted/40 border-t border-border mt-auto">
        <div className="max-w-3xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            DermaScan Kenya © {new Date().getFullYear()} — Providing accessible
            healthcare solutions across Kenya
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-smooth"
          >
            Built with love using caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}
