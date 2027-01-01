// Adapted from Pages & Parts: Indonesian words. The list shows what the app already knows, so the button starts a lesson instead of ticking the step.
import { useId, useState, type CSSProperties } from "react";
import "./setup-list.css";

type Props = {
  title: string;
  steps: { id: string; title: string; text: string; action: string }[];
  /** Ids of the steps that are already done. */
  done?: string[];
  onAction?: (id: string) => void;
  /** In ms. */
  duration?: number;
};

export function SetupList({ title, steps, done: ready = [], onAction, duration = 420 }: Props) {
  const next = (list: string[]) => steps.find((s) => !list.includes(s.id))?.id;
  const [open, setOpen] = useState(next(ready));
  const id = useId();
  const share = ready.length / steps.length;

  return (
    <div className="setup" data-all={share === 1 || undefined} style={{ "--setup-ms": `${duration}ms`, "--share": share } as CSSProperties}>
      <div className="setup-head">
        <svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14" /><circle cx="18" cy="18" r="14" pathLength="1" /><path d="M11.5 18.5l4.5 4.3 8.5-9" pathLength="1" /></svg>
        <span><b>{share === 1 ? "Semua misi selesai!" : title}</b><small role="status">{ready.length} dari {steps.length} selesai</small></span>
      </div>
      <ol>
        {steps.map((step) => {
          const ok = ready.includes(step.id), on = open === step.id;
          return (
            <li key={step.id} data-ok={ok || undefined} data-on={on || undefined}>
              <button type="button" aria-expanded={on} aria-controls={id + step.id} disabled={ok} onClick={() => setOpen(on ? undefined : step.id)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8 12.4l2.8 2.7L16.2 9.4" pathLength="1" /></svg>
                <span>{step.title}</span>
              </button>
              <div id={id + step.id} inert={!on || ok}><div><p>{step.text}</p><button type="button" onClick={() => onAction?.(step.id)}>{step.action}</button></div></div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
