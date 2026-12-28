import { useEffect, useRef } from "react";

/** One pending timeout at a time, cleared on unmount. */
export function useLater() {
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (fn: () => void, ms: number) => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(fn, ms);
  };
}

export function Typing({ who }: { who: string }) {
  return <span className="typing" role="img" aria-label={`${who} is typing`}><i /><i /><i /></span>;
}
