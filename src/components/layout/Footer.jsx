export default function Footer({
  brand = "FITFIESTA",
  links = [],
  socials = [],
  copyright = "© 2025 FitFiesta. All rights reserved.",
  tagline = "No excuses. Just gains.",
}) {
  return (
    <footer className="bg-slate-950 text-gray-400 px-6 py-10 border-t border-white/10">

      {/* Top Row */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Logo */}
        <div className="text-xl font-bold text-white tracking-wide">
          <span className="text-white">FIT</span>
          <span className="text-lime-400">FIESTA</span>
        </div>

        {/* Nav Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          {links.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="hover:text-white transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Socials */}
        <div className="flex gap-4 text-sm">
          {socials.map((s, i) => (
            <a
              key={i}
              href={s.href}
              className="hover:text-white transition"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto border-t border-white/10 my-6"></div>

      {/* Bottom Row */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">

        {/* Left */}
        <p>{copyright}</p>

        {/* Center */}
        <p className="italic text-gray-500">{tagline}</p>

        {/* Right */}
        <div className="flex gap-4">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms</a>
        </div>

      </div>

    </footer>
  );
}