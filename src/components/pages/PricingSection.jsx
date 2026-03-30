import { useState } from "react";
import PricingCard from "../ui/PricingCard";

export default function PricingSection({
  backgroundImg,
  plans = [],
}) {
  const [annual, setAnnual] = useState(false);

  return (
    <section
      className="relative py-20 text-white"
      style={{
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center">
          MEMBERSHIP PLANS
        </h2>

        <p className="text-center text-gray-400 mt-4">
          Invest in yourself. Pick the plan that matches your fire.
        </p>

        {/* Toggle */}
        <div className="flex justify-center items-center gap-4 mt-6">
          <span className={!annual ? "text-white" : "text-gray-400"}>
            Monthly
          </span>

          <button
            onClick={() => setAnnual(!annual)}
            className="w-14 h-7 bg-white/20 rounded-full relative"
          >
            <div
              className={`w-6 h-6 bg-white rounded-full absolute top-0.5 transition ${
                annual ? "left-7" : "left-0.5"
              }`}
            ></div>
          </button>

          <span className={annual ? "text-white" : "text-gray-400"}>
            Annual
          </span>

          <span className="text-xs bg-lime-400 text-black px-2 py-1 rounded-full">
            Save 20%
          </span>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {plans.map((plan, i) => (
            <PricingCard
              key={i}
              title={plan.title}
              price={
                annual
                  ? Math.floor(plan.price * 12 * 0.8)
                  : plan.price
              }
              features={plan.features}
              highlight={plan.highlight}
            />
          ))}
        </div>

      </div>
    </section>
  );
}