import { useState, useEffect } from "react";
import clsx from "clsx";
import Button from "../ui/Button";

export default function Navbar({ logo = "⚡ Brand", links = [] }) {
  const [open, setOpen] = useState(false);
  const [isHero, setIsHero] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // 👉 change 80 to your hero height trigger
      setIsHero(window.scrollY < 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={clsx(
        "w-full fixed top-0 left-0 z-50 transition-all duration-300",
        isHero
          ? "bg-transparent border-transparent"
          : "bg-slate-950/70 backdrop-blur-md border-b border-white/10 shadow-lg"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-white">
        
        {/* Logo */}
        <div className="text-xl font-bold">{logo}</div>

        {/* Desktop */}
        <div className="hidden md:flex gap-8">
          {links.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="hover:text-cyan-400 transition"
            >
              {link.name}
            </a>
          ))}
          <Button value="Join Now" variant="pulse"size="sm" color="green"/>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 text-white bg-slate-950/90 backdrop-blur">
          {links.map((link, i) => (
            <a key={i} href={link.href}>
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}