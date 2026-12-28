import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight, ArrowsHorizontal } from "@phosphor-icons/react";
import { formatCount } from "./content";

/** Photos that also have an 800px version (`<name>-s.webp`). */
const small = new Set([
  "kaia-lobby",
  "kaia-lobby-before",
  "kaia-rooftop",
  "kaia-reception",
  "c8660",
  "teduh-before",
  "f2889",
  "lantai-before",
  "b6391",
  "rumah-before",
  "e738f",
  "08dab",
  "a506c",
  "9c40e",
]);

export const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Photo({
  name,
  alt,
  sizes = "100vw",
  eager = false,
  className,
  style,
}: {
  name: string;
  alt: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const src = `/images/${name}.webp`;
  return (
    <img
      src={src}
      srcSet={
        small.has(name)
          ? `/images/${name}-s.webp 800w, ${src} 1536w`
          : undefined
      }
      sizes={small.has(name) ? sizes : undefined}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}

type Target = Pick<LinkProps, "to" | "params" | "search" | "hash">;

export function Button({
  children,
  tone = "ink",
  ...to
}: Target & { children: ReactNode; tone?: "ink" | "light" }) {
  return (
    <Link {...to} className={`btn ${tone}`}>
      <b>{children}</b>
      <i>
        <ArrowRight size={16} weight="bold" aria-hidden />
      </i>
    </Link>
  );
}

export function TextLink({
  children,
  label,
  ...to
}: Target & { children: ReactNode; label?: string }) {
  return (
    <Link {...to} className="lnk" aria-label={label}>
      {children} <ArrowRight size={14} weight="bold" aria-hidden />
    </Link>
  );
}

export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(() => (reducedMotion() ? 1 : 0));
  useEffect(() => {
    if (reducedMotion()) return setProgress(1);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const time = Math.min((now - start) / 1200, 1);
          setProgress(1 - (1 - time) ** 3);
          if (time < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <span ref={ref} className="count">
      <span className="sr-only">{value}</span>
      <span className="count-measure" aria-hidden>
        {value}
      </span>
      <span aria-hidden>{formatCount(value, progress)}</span>
    </span>
  );
}

/**
 * Before/after slider. A native range input sits on top of the photo, so mouse,
 * touch and arrow keys all work without extra code. `value` is the divider in percent.
 */
export function Compare({
  after,
  before,
  name,
  value,
  onChange,
  className = "",
  sizes,
  eager,
  tags = true,
  children,
}: {
  after: string;
  before: string;
  name: string;
  value: number;
  onChange: (value: number) => void;
  className?: string;
  sizes?: string;
  eager?: boolean;
  tags?: boolean;
  children?: ReactNode;
}) {
  return (
    <figure
      className={`ba ${className}`}
      style={{ "--p": `${value}%` } as CSSProperties}
    >
      <Photo
        name={after}
        alt={`${name} after the renovation`}
        sizes={sizes}
        eager={eager}
      />
      <Photo
        name={before}
        alt={`${name} before the renovation, an AI-made concept`}
        sizes={sizes}
        eager={eager}
        className="ba-before"
      />
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(value)}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`Compare ${name} before and after`}
        aria-valuetext={`${100 - Math.round(value)}% after`}
      />
      <span className="ba-line" />
      <span className="ba-knob">
        <ArrowsHorizontal size={22} weight="bold" aria-hidden />
      </span>
      {tags && (
        <>
          <span className="tagb l" data-off={value < 10} aria-hidden>
            Before
          </span>
          <span className="tagb r" data-off={value > 90} aria-hidden>
            After
          </span>
        </>
      )}
      {children}
    </figure>
  );
}
