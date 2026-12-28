import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { shades, shadeSlug, tones } from "./content";
import {
  AddButton,
  Arm,
  findProduct,
  shadeStyle,
  Swatches,
  useShop,
} from "./shop";

const wrap = (value: number) => ((value % 5) + 5) % 5;
const shadeIndex = (name: string) =>
  shades.findIndex((shade) => shade.name === name);

export function ShadeFinder() {
  const { match, setMatch } = useShop();
  const [state, setState] = useState({
    tone: match?.tone ?? 3,
    position: match?.shade ?? 2,
    built: match?.built ?? false,
  });
  const { tone: toneIndex, position, built } = state;
  const active = wrap(position);
  const shade = shades[active];
  const tone = tones[toneIndex];
  const [settled, setSettled] = useState(position);
  const start = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      setSettled(position);
  }, [position]);

  function update(patch: Partial<typeof state>) {
    const next = { ...state, ...patch };
    setState(next);
    setMatch({
      tone: next.tone,
      shade: wrap(next.position),
      built: next.built,
    });
  }
  // The track is endless, so travel to the nearest copy of the shade.
  const nearest = (index: number) =>
    position + ((index - active + 7) % 5) - 2;
  const choose = (index: number) => update({ position: nearest(index) });
  const step = (delta: number) => update({ position: position + delta });

  const trackStart = Math.floor(Math.min(position, settled) / 5) * 5 - 5;
  const trackCount =
    (Math.abs(Math.floor(position / 5) - Math.floor(settled / 5)) + 3) * 5;
  const isMatch = shade.name === tone.match;

  return (
    <section
      id="shades"
      className="finder"
      aria-labelledby="finder-title"
      data-shade={shade.name}
      style={shadeStyle(shade)}
    >
      <div className="finder-head">
        <h2 id="finder-title">
          Your shade, <em>not our bestseller</em>
        </h2>
        <p>
          Pick the arm closest to yours and see all five Cloud Tints on it.
        </p>
      </div>
      <div className="finder-grid">
        <div className="finder-try">
          <Arm
            tone={toneIndex}
            built={built}
            active={active}
            onPick={choose}
          />
          <div className="finder-controls">
            <fieldset className="tones">
              <legend>Your skin</legend>
              {tones.map((item, index) => (
                <label key={item.name}>
                  <input
                    type="radio"
                    name="tone"
                    className="sr-only"
                    checked={index === toneIndex}
                    onChange={() =>
                      update({
                        tone: index,
                        built: item.built,
                        position: nearest(shadeIndex(item.match)),
                      })
                    }
                  />
                  <span
                    className="tone-dot"
                    style={{ background: item.color }}
                  />
                  {item.name}
                </label>
              ))}
            </fieldset>
            <fieldset className="layers">
              <legend>Layers</legend>
              {["Sheer", "Built"].map((label, index) => (
                <label key={label}>
                  <input
                    type="radio"
                    name="layers"
                    className="sr-only"
                    checked={built === Boolean(index)}
                    onChange={() => update({ built: Boolean(index) })}
                  />
                  {label}
                  <small>{index ? "3 layers" : "1 layer"}</small>
                </label>
              ))}
            </fieldset>
          </div>
        </div>
        <div className="finder-result">
          <div className="shade-carousel">
            <button
              className="shade-arrow"
              aria-label="Previous shade"
              onClick={() => step(-1)}
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <div
              className="shade-stage"
              role="group"
              aria-label="Cloud Tint shades. Swipe or use arrow keys to change shade."
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                  event.preventDefault();
                  step(event.key === "ArrowRight" ? 1 : -1);
                }
              }}
              onPointerDown={(event) => {
                start.current = { x: event.clientX, y: event.clientY };
                dragged.current = false;
              }}
              onPointerUp={(event) => {
                if (!start.current) return;
                const dx = event.clientX - start.current.x;
                const dy = event.clientY - start.current.y;
                start.current = null;
                if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
                  dragged.current = true;
                  step(dx < 0 ? 1 : -1);
                }
              }}
              onPointerCancel={() => {
                start.current = null;
              }}
            >
              <div
                className="shade-track"
                style={
                  {
                    "--position": position,
                    "--track-start": trackStart,
                    "--track-count": trackCount,
                  } as CSSProperties
                }
                onTransitionEnd={(event) => {
                  if (event.target === event.currentTarget)
                    setSettled(position);
                }}
              >
                {Array.from({ length: trackCount }, (_, i) => trackStart + i).map(
                  (slot) => {
                    const item = shades[wrap(slot)];
                    return (
                      <button
                        key={slot}
                        className="shade-product"
                        data-active={slot === position}
                        aria-hidden="true"
                        tabIndex={-1}
                        style={{ "--offset": slot } as CSSProperties}
                        onClick={() => {
                          if (!dragged.current) choose(wrap(slot));
                          dragged.current = false;
                        }}
                      >
                        <img
                          src={`/images/tint-${item.name.toLowerCase()}.webp`}
                          alt=""
                          draggable="false"
                          decoding="sync"
                        />
                      </button>
                    );
                  },
                )}
              </div>
            </div>
            <button
              className="shade-arrow"
              aria-label="Next shade"
              onClick={() => step(1)}
            >
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
          <Swatches active={active} onPick={choose} />
          <div className="finder-copy" aria-live="polite" aria-atomic="true">
            <p className="finder-tag">
              {isMatch
                ? `Our pick for ${tone.name.toLowerCase()} skin`
                : shade.name === tone.also
                  ? `Also good on ${tone.name.toLowerCase()} skin`
                  : "Your own pick"}
            </p>
            <h3>{shade.name}</h3>
            <p>{isMatch ? tone.why : shade.description}</p>
          </div>
          <AddButton product={findProduct(shadeSlug(shade))!} />
          <div className="finder-links">
            {isMatch ? (
              <button onClick={() => choose(shadeIndex(tone.also))}>
                Also try {tone.also}
              </button>
            ) : (
              <button onClick={() => choose(shadeIndex(tone.match))}>
                Back to {tone.match}
              </button>
            )}
            <Link to="/products/$slug" params={{ slug: shadeSlug(shade) }}>
              See {shade.name} up close
            </Link>
          </div>
        </div>
      </div>
      <p className="finder-note">
        Colours on screen are an estimate. Skin, light and displays all differ.
      </p>
    </section>
  );
}
