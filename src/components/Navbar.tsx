"use client";

import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { href: "#home", label: "首页" },
  { href: "#about", label: "企业介绍" },
  { href: "#products", label: "产品方案" },
  { href: "#technology", label: "技术优势" },
  { href: "#applications", label: "应用场景" },
  { href: "#service", label: "服务支持" },
  { href: "#contact", label: "联系我们" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-line/80 bg-white/88 shadow-[0_18px_50px_rgba(8,17,31,0.08)] backdrop-blur-xl"
          : "border-white/10 bg-ink/20 backdrop-blur-sm"
      }`}
    >
      <nav className="section-shell flex h-20 items-center justify-between">
        <a
          href="#home"
          className={`group flex items-center gap-3 ${
            scrolled ? "text-ink" : "text-white"
          }`}
          aria-label="Industrial Boiler Solutions 首页"
        >
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-energy to-cyanline shadow-glow">
            <span className="h-5 w-5 rounded-md border-2 border-white/90" />
          </span>
          <span className="leading-tight">
            <span className="block font-[family-name:var(--font-inter)] text-sm font-extrabold tracking-[0.16em]">
              IBS
            </span>
            <span
              className={`block text-xs ${
                scrolled ? "text-steel" : "text-white/68"
              }`}
            >
              Industrial Boiler Solutions
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-0 after:bg-cyanline after:transition-all hover:after:w-full ${
                scrolled
                  ? "text-graphite hover:text-energy"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className={`hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 lg:flex ${
            scrolled
              ? "bg-ink text-white shadow-industrial hover:bg-energy"
              : "bg-white text-ink hover:bg-cyanline"
          }`}
        >
          <Phone className="h-4 w-4" />
          商务咨询
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className={`grid h-11 w-11 place-items-center rounded-xl border transition lg:hidden ${
            scrolled
              ? "border-line bg-white text-ink"
              : "border-white/20 bg-white/10 text-white"
          }`}
          aria-label={open ? "关闭菜单" : "打开菜单"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden border-t border-line/80 bg-white transition-all duration-300 lg:hidden ${
          open ? "max-h-[460px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="section-shell grid gap-1 py-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-graphite transition hover:bg-mist hover:text-energy"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
