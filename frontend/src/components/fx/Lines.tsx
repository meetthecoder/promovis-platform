import type { ReactNode } from "react";
import { delay } from "@/lib/scroll";

/** Each line slides up from behind a mask when it scrolls into view. */
export default function Lines({
  lines,
  start = 0,
  step = 90,
}: {
  lines: ReactNode[];
  start?: number;
  step?: number;
}) {
  return lines.map((line, i) => (
    <span
      key={i}
      data-reveal="mask"
      className="-mb-[0.12em] block overflow-hidden pb-[0.12em]"
      style={delay(start + i * step)}
    >
      <span className="block">{line}</span>
    </span>
  ));
}
