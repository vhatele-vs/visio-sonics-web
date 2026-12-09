export default function HeroFooter() {
  return (
    <div
      style={{ "--vs-delay": "1s" } as React.CSSProperties}
      className="
        vs-fade
        flex
        items-center
        justify-center
        pb-12
        md:pb-16
      "
    >
      <div
        className="
          flex
          flex-col
          items-center
          gap-4
          text-muted
        "
      >
        <span
          className="
            text-[10px]
            uppercase
            tracking-[0.45em]
          "
        >
          Explore
        </span>

        <span
          aria-hidden="true"
          className="
            h-10
            w-px
            bg-white/20
          "
        />
      </div>
    </div>
  );
}
