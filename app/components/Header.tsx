"use client";

import { useState } from "react";

const NAV_LINKS = [
  { href: "#price", label: "Услуги" },
  { href: "#format", label: "Как работаем" },
  { href: "#contacts", label: "Контакты" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-black/8 bg-white/82 backdrop-blur-[20px] backdrop-saturate-[180%]">
      <div className="mx-auto flex h-[52px] max-w-[1000px] items-center gap-8 px-[22px]">
        <div className="text-[17px] font-semibold">
          EnjoyApple
          <span className="font-normal text-[#86868b]">.by</span>
        </div>

        <nav className="hidden gap-7 text-sm text-[#1d1d1f] sm:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-[#1d1d1f] no-underline hover:underline">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex-1" />

        <a
          href="#lead"
          className="hidden rounded-full bg-[#0a66ff] px-[18px] py-2 text-sm font-medium text-white no-underline hover:bg-[#0a4fc2] hover:text-white sm:inline-block"
        >
          Оставить заявку
        </a>

        <button
          type="button"
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex flex-col gap-[5px] sm:hidden"
        >
          <span className="block h-[1.5px] w-[18px] rounded-[2px] bg-[#1d1d1f]" />
          <span className="block h-[1.5px] w-[18px] rounded-[2px] bg-[#1d1d1f]" />
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-4 border-t border-black/8 bg-white px-[22px] py-5 sm:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[15px] text-[#1d1d1f] no-underline"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#lead"
            onClick={() => setMenuOpen(false)}
            className="rounded-full bg-[#0a66ff] px-[18px] py-3 text-center text-sm font-medium text-white no-underline"
          >
            Оставить заявку
          </a>
        </div>
      )}
    </header>
  );
}
