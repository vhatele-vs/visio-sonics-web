import { heroContent } from "./hero.data";

export default function HeroIdentity() {
  return (
    <div className="vs-rise">
      <div className="inline-flex items-center gap-3 sm:gap-4">

        <span
          aria-hidden="true"
          className="h-px w-12 sm:w-16 bg-(--vs-accent)"
        />

        <span
          className="
            text-[11px]
            uppercase
            tracking-[0.45em]
            sm:tracking-[0.55em]
            text-(--vs-accent)
          "
        >
          {heroContent.eyebrow}
        </span>

        <span
          aria-hidden="true"
          className="h-px w-10 sm:w-12 bg-(--vs-accent)"
        />

      </div>
    </div>
  );
}
