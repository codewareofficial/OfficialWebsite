import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const storyPanels = [
  {
    id: "who-we-are",
    label: "01 — Who we are",
    ariaLabel: "Who we are: Code without limits",
    title: ["Code", "Without", "Limits"],
    background: "#D4643B",
    foreground: "#ffffff",
  },
  {
    id: "the-mission",
    label: "02 — The mission",
    ariaLabel: "The mission: Learn, build, share",
    title: ["Learn", "Build", "Share"],
    background: "#050505",
    foreground: "#ffffff",
  },
  {
    id: "what-we-do",
    label: "03 — What we do",
    ariaLabel: "What we do: Code, hack, ship",
    title: ["Code.", "Hack.", "Ship."],
    background: "#D9A84E",
    foreground: "#050505",
  },
  {
    id: "why-join-us",
    label: "04 — Why join us",
    ariaLabel: "Why join us: Future proof skills",
    title: ["Future", "Proof", "Skills"],
    background: "#00D4FF",
    foreground: "#050505",
  },
  {
    id: "join-us",
    label: "05 — Join us",
    ariaLabel: "Join us: Ready to begin?",
    title: ["Ready", "To", "Begin?"],
    background: "#050505",
    foreground: "#ffffff",
  },
];

export default function StoryScrollDemo() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      const panels = gsap.utils.toArray("[data-story-panel]", rootRef.current);

      panels.forEach((panel, index) => {
        gsap.set(panel, { zIndex: index + 1 });

        const inner = panel.querySelector(".story-panel-inner");
        if (!inner) return;

        if (index > 0) {
          gsap.set(inner, { rotation: 12, transformOrigin: "bottom left" });
          gsap.to(inner, {
            rotation: 0,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top bottom",
              end: "top 25%",
              scrub: true,
            },
          });
        }

        if (index < panels.length - 1) {
          ScrollTrigger.create({
            trigger: panel,
            start: "bottom bottom",
            end: "bottom top",
            pin: true,
            pinSpacing: false,
          });
        }
      });

      ScrollTrigger.refresh();
    }, rootRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={rootRef} aria-label="Codeware introduction" className="w-full overflow-x-hidden">
      {storyPanels.map((panel) => (
        <section
          key={panel.id}
          data-story-panel
          aria-label={panel.ariaLabel}
          className="relative h-[100svh] min-h-[420px] w-full overflow-hidden"
        >
          <div
            className="story-panel-inner relative flex h-[100svh] min-h-[420px] w-full flex-col justify-between gap-6 px-[4vw] pb-[5vh] pt-24 md:pt-28"
            style={{ backgroundColor: panel.background, color: panel.foreground, transformOrigin: "bottom left" }}
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] sm:text-xs">
              {panel.label}
            </p>
            <h2 className="max-w-[94vw] select-none text-[clamp(3rem,min(12vw,24vh),12rem)] font-black uppercase leading-[0.82] tracking-[-0.045em] text-balance">
              {panel.title.map((word) => (
                <span key={word} className="block">{word}</span>
              ))}
            </h2>
          </div>
        </section>
      ))}
    </div>
  );
}
