import clsx from "clsx";

export default function Button({
  value,
  variant = "neon",
  size = "md",
  color = "cyan",
  onClick,
  href,
  icon,
  loading = false,
  disabled = false,
  className,
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

  // ✅ Sizes
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-lg",
  };

  // ✅ Color map (fix Tailwind issue)
  const colors = {
    cyan: "text-cyan-400 border-cyan-400 hover:bg-cyan-400",
    pink: "text-pink-400 border-pink-400 hover:bg-pink-400",
    green: "text-green-400 border-green-400 hover:bg-green-400",
  };

  // ✅ Variants
  const variants = {
    cosmic:
      "rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 hover:scale-105 shadow-lg shadow-purple-500/40",

    neon: `rounded-lg border ${colors[color]} hover:text-black shadow-[0_0_10px]`,

    glass:
      "rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 shadow-lg",

    gradient:
      "rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-pink-500 hover:to-yellow-500",

    threed:
      "rounded-lg bg-blue-600 active:translate-y-1 active:shadow-inner shadow-md",

    ghost:
      "rounded-lg border border-gray-500 text-gray-300 hover:bg-gray-800",

    pulse:
      "rounded-full bg-green-500 animate-pulse shadow-[0_0_20px_#ec4899]",

    outline:
      "relative rounded-lg border border-white overflow-hidden group",

    shine:
      "relative rounded-lg bg-yellow-400 text-black overflow-hidden group",
  };

  const Comp = href ? "a" : "button";

  return (
    <Comp
      href={href}
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx(base, sizes[size], variants[variant], className)}
    >
      {/* Special effects */}
      {variant === "outline" && (
        <span className="absolute inset-0 bg-white translate-x-full group-hover:translate-x-0 transition duration-300"></span>
      )}

      {variant === "shine" && (
        <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition duration-700"></span>
      )}

      {/* Content */}
      <span className="relative flex items-center gap-2">
        {loading ? "⏳" : icon && <span>{icon}</span>}
        {loading ? "Loading..." : value}
      </span>
    </Comp>
  );
}