import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

export default function CoachesCinematic({ coaches = [] }) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <div ref={ref} className="relative h-[300vh]">

      {/* Sticky Section */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center text-white">

        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-6xl font-bold">
            MEET THE COACHES
          </h2>
          <p className="text-gray-400 mt-4">
            World-class trainers who live and breathe fitness.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl px-6">

          {coaches.map((coach, i) => {
            const start = i * 0.2;
            const end = start + 0.2;

            const opacity = useTransform(
              scrollYProgress,
              [start, end],
              [0, 1]
            );

            const y = useTransform(
              scrollYProgress,
              [start, end],
              [50, 0]
            );

            return (
              <motion.div
                key={i}
                style={{ opacity, y }}
                className="bg-slate-900/60 backdrop-blur border border-white/10 rounded-xl p-6 text-center"
              >
                {/* Avatar */}
                <div className="w-24 h-24 mx-auto rounded-full bg-linear-to-br from-lime-400 to-cyan-400 flex items-center justify-center text-black font-bold text-xl">
                  {coach.initials}
                </div>

                {/* Name */}
                <h3 className="mt-4 text-xl font-bold">
                  {coach.name}
                </h3>

                {/* Type */}
                <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300">
                  {coach.type}
                </span>

                {/* Description */}
                <p className="mt-4 text-gray-400 text-sm">
                  {coach.desc}
                </p>
              </motion.div>
            );
          })}

        </div>
      </div>
    </div>
  );
}