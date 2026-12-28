import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode, type RefObject } from "react";
import { Link } from "@tanstack/react-router";
import { chapters, legal } from "./content";

export const pad = (n: number) => String(n).padStart(2, "0");

/** `morph` gives the photo a shared name, so View Transitions can move it between views and pages. */
export function Photo({ name, alt, eager = false, morph, position }: { name: string; alt: string; eager?: boolean; morph?: string; position?: string }) {
  const style: CSSProperties = { viewTransitionName: morph && `photo-${morph}`, objectPosition: position };
  return <img src={`/images/${name}`} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" className={morph && "morph"} style={style} />;
}

export function Dialog({ title, children, close, className = "note" }: { title: string; children: ReactNode; close: () => void; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    // The browser returns focus to the opener, but only if the dialog closes before React removes it.
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return <dialog ref={ref} className={className} aria-label={title} onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className="dialog-inner">
      <header className="mono"><span>{title}</span><button className="action" onClick={close}>[ Close ]</button></header>
      {children}
    </div>
  </dialog>;
}

/** Top bar. `dock` is only passed on the landing page, where the big wordmark turns into the logo. */
export function Bar({ count, label, progress, dock = "docked", logo }: { count: ReactNode; label: string; progress?: number; dock?: Dock; logo?: RefObject<HTMLAnchorElement | null> }) {
  const [menu, setMenu] = useState(false);
  return <header className="bar mono" data-dock={dock}>
    <div className="bar-left">
      <Link to="/" hash="chapter-0" ref={logo} className="logo" aria-label="Norte, home" tabIndex={dock === "docked" ? 0 : -1} viewTransition>Norte</Link>
      <span className="bar-place">Jakarta and Singapore</span>
    </div>
    <div className="bar-progress">
      <span>{count}</span>
      {progress !== undefined && <span className="track" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></span>}
      <span className="bar-label">{label}</span>
    </div>
    <div className="bar-actions">
      <button className="action" onClick={() => setMenu(true)} aria-haspopup="dialog">[ Menu ]</button>
      <Link className="action" to="/" hash="chapter-5">[ Let’s talk ]</Link>
    </div>
    {menu && <Dialog title="Chapters" className="menu" close={() => setMenu(false)}>
      <nav aria-label="Chapters">{chapters.map((title, i) => <Link key={title} to="/" hash={`chapter-${i}`} onClick={() => setMenu(false)}><span className="mono">{pad(i)}</span><span>{title}</span></Link>)}</nav>
      <a className="action mono" href="mailto:hello@norte.studio">hello@norte.studio</a>
    </Dialog>}
  </header>;
}

export type Dock = "top" | "moving" | "docked";

/** Shrinks the sticky wordmark into the bar logo while scrolling. With reduced motion it only swaps the two. */
export function useWordmark(logo: RefObject<HTMLAnchorElement | null>) {
  const mark = useRef<HTMLHeadingElement>(null);
  const [dock, setDock] = useState<Dock>("top");
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = mark.current!, target = logo.current!;
      const height = el.offsetHeight;
      const t = Math.min(1, Math.max(0, scrollY / (height * 0.893)));
      if (still.matches) { el.style.transform = ""; setDock(t < 1 ? "top" : "docked"); return; }
      const end = parseFloat(getComputedStyle(target).fontSize) / parseFloat(getComputedStyle(el).fontSize);
      const mid = Math.max(0.33, end);
      // Shrink below the bar first (until it is clear of the chapter counter), then slide up into the logo.
      const a = Math.min(1, t / 0.75), b = Math.max(0, (t - 0.75) / 0.25);
      const scale = 1 + (mid - 1) * a + (end - mid) * b;
      const y = (target.getBoundingClientRect().top - parseFloat(getComputedStyle(el).top)) * b;
      el.style.transform = `translateY(${y}px) scale(${scale})`;
      setDock(t === 1 ? "docked" : b > 0 ? "moving" : "top");
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    document.fonts.ready.then(queue);
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    still.addEventListener("change", queue);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", queue); removeEventListener("resize", queue); still.removeEventListener("change", queue); };
  }, [logo]);
  return { mark, dock };
}

/** Moves the list photo with the cursor, kept between the row's name and the next column. */
export function follow(event: PointerEvent<HTMLElement>) {
  const list = event.currentTarget, photo = list.querySelector<HTMLElement>(".follow");
  const name = (event.target as Element).closest(".service-row, .case-row")?.querySelector(".service-name, h3");
  if (event.pointerType !== "mouse" || !photo || !name) return;
  const box = list.getBoundingClientRect();
  let next = name.nextElementSibling;
  while (next && !next.getBoundingClientRect().width) next = next.nextElementSibling;
  const min = name.getBoundingClientRect().right + 24, max = (next?.getBoundingClientRect().left ?? box.right) - photo.offsetWidth - 16;
  photo.style.translate = `${Math.min(max, Math.max(min, event.clientX + 28)) - box.left}px ${event.clientY - box.top - photo.offsetHeight / 2}px`;
}
export function Follow({ photos, active }: { photos: { name: string; morph?: string }[]; active: number | null }) {
  return <div className="follow" aria-hidden="true">{photos.map((photo, i) => <div key={photo.name} data-on={i === active || undefined} className={photo.morph && "morph"} style={{ viewTransitionName: photo.morph && `photo-${photo.morph}` }}><Photo name={photo.name} alt="" /></div>)}</div>;
}

/** Horizontal photo strip with a counter and previous/next buttons. */
export function Gallery({ label, photos }: { label: string; photos: { image: string; alt: string }[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ index: 0, start: true, end: false });
  const update = () => {
    const el = strip.current!;
    const start = el.scrollLeft < 2, end = el.scrollLeft > el.scrollWidth - el.clientWidth - 2;
    const lefts = Array.from(el.children, child => Math.abs((child as HTMLElement).offsetLeft - (el.firstElementChild as HTMLElement).offsetLeft - el.scrollLeft));
    setAt({ index: end && !start ? photos.length - 1 : lefts.indexOf(Math.min(...lefts)), start, end });
  };
  useEffect(() => {
    const size = new ResizeObserver(update);
    size.observe(strip.current!);
    return () => size.disconnect();
  }, []);
  const move = (step: number) => {
    const el = strip.current!, photo = el.firstElementChild as HTMLElement;
    el.scrollBy({ left: step * (photo.offsetWidth + 8) });
  };
  return <div className="gallery">
    <div className="strip" ref={strip} onScroll={update} role="region" tabIndex={0} aria-label={label}>
      {photos.map(photo => <figure key={photo.image}><Photo name={photo.image} alt={photo.alt} /></figure>)}
    </div>
    <div className="gallery-bar mono">
      <span aria-live="polite">{pad(at.index + 1)} / {pad(photos.length)}</span>
      <div><button className="action" disabled={at.start} onClick={() => move(-1)} aria-label="Previous photo">[ Prev ]</button><button className="action" disabled={at.end} onClick={() => move(1)} aria-label="Next photo">[ Next ]</button></div>
    </div>
  </div>;
}

export function Footer() {
  const [policy, setPolicy] = useState<string | null>(null);
  return <footer className="footer">
    <div className="footer-columns mono">
      <nav aria-label="Footer"><h2>Site</h2><Link to="/work">Work</Link><Link to="/" hash="chapter-1">About</Link><Link to="/" hash="chapter-5">Contact</Link>{Object.keys(legal).map(name => <button key={name} onClick={() => setPolicy(name)}>{name}</button>)}</nav>
      <address><h2>Jakarta</h2><span>Jl. Senopati No. 12, Lt. 3</span><span>12190 South Jakarta</span><a href="tel:+622100000000">+62 21 0000 0000</a></address>
      <address><h2>Singapore</h2><span>8 Club Street, #02-01</span><span>069472 Singapore</span><a href="tel:+6500000000">+65 0000 0000</a></address>
      <div><h2>Follow us</h2><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">TikTok</a></div>
    </div>
    <p className="wordmark" aria-hidden="true">Norte</p>
    <div className="footer-legal mono"><span>© Norte Communication 2026. All rights reserved.</span><span>Design and build in-house</span></div>
    {policy && <Dialog title={policy} close={() => setPolicy(null)}><div className="note-text"><h2>{policy}</h2><p>{legal[policy]}</p></div></Dialog>}
  </footer>;
}
