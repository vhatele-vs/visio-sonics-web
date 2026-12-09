import { heroContent } from "./hero.data";

export default function HeroHeadline() {
  return (
    <h1
      aria-label={heroContent.headline.join(" ")}
      style={{ "--vs-delay": "0.1s", "--vs-rise": "28px" } as React.CSSProperties}
      className="
        vs-rise
        max-w-4xl
        font-display
        font-normal
        tracking-tight
        leading-[1.1]
        text-white
        text-[clamp(2.5rem,6vw,5.5rem)]
      "
    >
      {heroContent.headline.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </h1>
  );
}
