export default function PricingCard({
  title,
  price,
  features,
  highlight,
}) {
  return (
    <div
      className={`relative rounded-xl border border-white/10 backdrop-blur-md bg-slate-900/60 p-6 flex flex-col justify-between transition ${
        highlight
          ? "scale-105 shadow-[0_0_40px_rgba(132,204,22,0.4)]"
          : ""
      }`}
    >
      {/* Most Popular */}
      {highlight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime-400 text-black text-xs px-4 py-1 rounded-full font-semibold">
          MOST POPULAR
        </div>
      )}

      <div>
        <h3 className="text-xl font-bold">{title}</h3>

        <div className="mt-4 text-4xl font-bold">
          ₹{price}
          <span className="text-gray-400 text-lg">/mo</span>
        </div>

        <ul className="mt-6 space-y-3 text-gray-300">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="text-lime-400">✔</span> {f}
            </li>
          ))}
        </ul>
      </div>

      <button
        className={`mt-6 py-3 rounded-full transition ${
          highlight
            ? "bg-lime-400 text-black"
            : "border border-white/20 hover:bg-white/10"
        }`}
      >
        Get Started
      </button>
    </div>
  );
}