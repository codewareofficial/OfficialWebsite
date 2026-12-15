import { useEffect, useRef, useState } from "react";
import ArrowLeft from "lucide-react/dist/esm/icons/arrow-left.js";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right.js";
import { Link } from "react-router-dom";

const teams = [
  {
    id: "web-development",
    name: "Web Development",
    displayWord: "STATELESS",
    description: "Explore the tools and ideas behind useful, accessible web experiences.",
    color: "#00D4FF",
  },
  {
    id: "blockchain-development",
    name: "Blockchain Development",
    displayWord: "LEDGER",
    description: "Learn about decentralized systems, smart contracts, and blockchain technologies.",
    color: "#D4643B",
  },
  {
    id: "ui-ux-design",
    name: "UI/UX Design",
    displayWord: "WIREFRAMES",
    description: "Shape clear, thoughtful interfaces around real user needs.",
    color: "#8C6CE7",
  },
  {
    id: "ai-ml",
    name: "AI & ML",
    displayWord: "TENSOR",
    description: "Explore data, models, and the methods behind machine learning.",
    color: "#7A9A6B",
  },
  {
    id: "app-development",
    name: "App Development",
    displayWord: "APPS",
    description: "Design and build useful applications for everyday problems.",
    color: "#D9A84E",
  },
];

const noiseTexture = "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.08'/%3E%3C/svg%3E\")";

export default function TeamsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef(null);
  const activeTeam = teams[activeIndex];

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const navigate = (direction) => {
    if (isAnimating) return;

    setIsAnimating(true);
    setActiveIndex((current) => direction === "next"
      ? (current + 1) % teams.length
      : (current + teams.length - 1) % teams.length);

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setIsAnimating(false), 650);
  };

  return (
    <section
      id="technical-teams"
      aria-label="Codeware technical teams"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: `${activeTeam.color}90`, transition: "background-color 650ms cubic-bezier(0.4,0,0.2,1)" }}
    >
      <div className="relative h-[100svh] min-h-[560px] w-full overflow-hidden sm:min-h-[680px]">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40" style={{ backgroundImage: noiseTexture, backgroundSize: "200px 200px" }} />

        <div
          key={activeTeam.id}
          aria-hidden="true"
          className="team-carousel-keyword pointer-events-none absolute inset-x-0 top-[clamp(6.5rem,18vh,9rem)] z-[2] mx-auto w-full max-w-[94vw] px-3 text-center select-none text-[clamp(2.75rem,13vw,10rem)] font-black uppercase leading-[0.86] tracking-[-0.05em] break-words text-balance text-white/75"
        >
          {activeTeam.displayWord}
        </div>

        <p className="absolute left-4 top-6 z-20 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 sm:left-8">
          Teams
        </p>

        <div className="absolute inset-x-4 bottom-6 z-20 flex flex-col gap-5 sm:bottom-10 sm:left-24 sm:right-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[320px]">
            <p className="mb-2 text-base font-bold uppercase tracking-widest text-white/95 sm:mb-3 sm:text-[22px]">
              {activeTeam.name}
            </p>
            <p className="mb-5 text-xs leading-relaxed text-white/85 sm:text-sm">
              {activeTeam.description}
            </p>
            <div className="flex gap-4">
              <button type="button" onClick={() => navigate("prev")} aria-label="Previous team" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white transition-all hover:scale-110 hover:bg-white/10 sm:h-16 sm:w-16">
                <ArrowLeft aria-hidden="true" size={26} strokeWidth={2.25} />
              </button>
              <button type="button" onClick={() => navigate("next")} aria-label="Next team" className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white transition-all hover:scale-110 hover:bg-white/10 sm:h-16 sm:w-16">
                <ArrowRight aria-hidden="true" size={26} strokeWidth={2.25} />
              </button>
            </div>
          </div>

          <Link to="/team" className="ml-auto flex items-center text-2xl font-black uppercase tracking-tight text-white transition-opacity hover:opacity-80 sm:ml-0 sm:text-5xl">
            Discover It <ArrowRight aria-hidden="true" className="ml-2 h-5 w-5 sm:h-8 sm:w-8" strokeWidth={2.25} />
          </Link>
        </div>
      </div>
    </section>
  );
}
