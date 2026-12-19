"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/content";
import SearchModal from "./SearchModal";

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setSearch((open) => !open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const link = "text-text-dim hover:text-green transition-colors";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-md text-sm">
        <div className="max-w-5xl mx-auto flex items-center gap-3 px-4 py-3">
          <a href="/#hero" className="text-green font-bold mr-auto">
            zakaria@portfolio<span className="cursor-blink" aria-hidden="true">_</span>
          </a>
          <nav aria-label="Sections" className="hidden lg:flex gap-5 mr-3">
            {navLinks.map((l) => <a key={l.href} href={l.href} className={link}>{l.label}</a>)}
          </nav>
          <button type="button" onClick={() => setSearch(true)} className={`${link} border border-border rounded px-2.5 py-1`}>
            search <kbd className="hidden sm:inline text-xs">ctrl+k</kbd>
          </button>
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu" className={`${link} lg:hidden border border-border rounded px-2.5 py-1`}>
            {menu ? "close" : "menu"}
          </button>
        </div>
        {menu && (
          <nav id="menu" aria-label="Sections" className="lg:hidden border-t border-border px-4 py-2 grid">
            {navLinks.map((l) => <a key={l.href} href={l.href} onClick={() => setMenu(false)} className={`${link} py-2`}>{l.label}</a>)}
          </nav>
        )}
      </header>
      {search && <SearchModal onClose={() => setSearch(false)} />}
    </>
  );
}
