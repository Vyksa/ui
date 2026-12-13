import { useState } from "react";
import "./flip.css";

function format(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}
function Digit({ value, old }: { value: string; old: string }) {
  return (
    <span className="digit">
      <span className="leaf top" data-number={value} />
      <span className="leaf bottom" data-number={value} />
      {old !== value && (
        <span key={value} className="hinge">
          <span className="leaf bottom stationary" data-number={old} />
          <span className="leaf top falling" data-number={old} />
          <span className="leaf bottom landing" data-number={value} />
        </span>
      )}
    </span>
  );
}
export function FlipClock({ seconds }: { seconds: number }) {
  // Flip only on consecutive ticks. Scrubbing and restoring a timer should be immediate.
  const [frame, setFrame] = useState({ seconds, from: seconds });
  if (frame.seconds !== seconds)
    setFrame({
      seconds,
      from: frame.seconds === seconds + 1 ? frame.seconds : seconds,
    });
  const time = format(seconds);
  const previous = format(frame.from);
  return (
    <output aria-live="off">
      <span className="time-text">{time}</span>
      <span className="plates" aria-hidden="true">
        {Array.from(time, (value, i) =>
          value === ":" ? (
            <span key={i} className="colon" />
          ) : (
            <Digit key={i} value={value} old={previous[i]} />
          ),
        )}
      </span>
    </output>
  );
}
