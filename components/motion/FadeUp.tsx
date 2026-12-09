import type { ReactNode } from "react";

import { Reveal } from "./Reveal";

interface FadeUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function FadeUp({ children, className, delay = 0 }: FadeUpProps) {
  return (
    <Reveal className={className} delay={delay} y={32} amount={0.2}>
      {children}
    </Reveal>
  );
}
