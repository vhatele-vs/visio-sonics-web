import Button from "@/components/ui/Button";
import { heroContent } from "./hero.data";

export default function HeroActions() {
  return (
    <div
      className="vs-rise"
      style={{ "--vs-delay": "0.35s", "--vs-rise": "20px" } as React.CSSProperties}
    >
      <Button href={heroContent.primaryAction.href} size="lg">
        {heroContent.primaryAction.label}<span aria-hidden="true" className="ml-3">→</span>
      </Button>
    </div>
  );
}
