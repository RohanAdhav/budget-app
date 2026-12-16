import { useState } from "react";
import { shiftMonth, startOfMonth } from "../utils/months";

// Which month the screen is showing. Starts on the current month.
export default function useMonth() {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));

  // You can look back as far as you like, but not into the future.
  const canGoNext = month.getTime() < startOfMonth(new Date()).getTime();

  const previous = () => setMonth((m) => shiftMonth(m, -1));
  const next = () => {
    if (canGoNext) setMonth((m) => shiftMonth(m, 1));
  };
  const goToCurrent = () => setMonth(startOfMonth(new Date()));

  return { month, canGoNext, previous, next, goToCurrent };
}
