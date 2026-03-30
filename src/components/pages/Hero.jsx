import { useEffect, useState } from "react";
import Button from "../ui/Button";

// 🔥 Counter Hook
function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
}

export default function Hero({
  heading,
  subHeading,
  paragraph,
  backgroundImg,
  firstButtonText,
  secondButtonText,
}) {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  // ✅ Typewriter
  useEffect(() => {
    if (index < subHeading.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + subHeading[index]);
        setIndex(index + 1);
      }, 40);
      return () => clearTimeout(timeout);
    }
  }, [index, subHeading]);

  // ✅ Stats
  const members = useCountUp(2000);
  const trainers = useCountUp(15);
  const classes = useCountUp(30);

  return (
    <section
      className="relative w-full h-screen flex flex-col items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0"></div>

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-size-[40px_40px]"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-6">
        
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          {heading}
        </h1>

        {/* Typewriter */}
        <h2 className="mt-4 text-lg md:text-xl text-gray-300 min-h-7">
          {displayText}
          <span className="animate-pulse">|</span>
        </h2>

        {/* Paragraph */}
        <p className="mt-4 text-gray-400">{paragraph}</p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="gradient" color="green" size="lg" value={firstButtonText} />
          <Button variant="neon" color="cyan" size="lg" value={secondButtonText} />
        </div>

        {/* 🔥 Stats */}
        <div className="mt-12 grid grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-3xl font-bold">{members}+</h3>
            <p className="text-gray-400 text-sm">Members</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">{trainers}</h3>
            <p className="text-gray-400 text-sm">Expert Trainers</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">{classes}+</h3>
            <p className="text-gray-400 text-sm">Weekly Classes</p>
          </div>
        </div>
      </div>

      {/* 🔻 Scroll Indicator */}
      <div className="absolute bottom-6 flex flex-col items-center text-gray-400 animate-bounce">
        <span className="text-xl">↓</span>
      </div>
    </section>
  );
}