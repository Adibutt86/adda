"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/data/company";

// Image carousel with a lightbox. Images carry alt text only – no visible captions.
// Photographs are pre-sized WebP files with a half-size variant (see Pic.tsx).
const srcOf = (i: Img) => `/assets/img/projects/${i.name}.webp`;
const srcSet = (i: Img) =>
  `/assets/img/projects/${i.name}-s.webp ${i.sw}w, /assets/img/projects/${i.name}.webp ${i.w}w`;

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

export default function ProjectGallery({ images, title }: { images: Img[]; title: string }) {
  const track = useRef<HTMLUListElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const touchX = useRef<number | null>(null);
  const n = images.length;

  /* Carousel: follow whichever slide is most visible ------------------------- */
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio > 0.6) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { root: el, threshold: [0.6] },
    );
    el.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    const slide = el?.children[Math.max(0, Math.min(n - 1, i))] as HTMLElement | undefined;
    if (el && slide) el.scrollTo({ left: slide.offsetLeft - el.offsetLeft - (el.clientWidth - slide.clientWidth) / 2, behavior: "smooth" });
  }, [n]);

  const onTrackKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(active - 1); }
  };

  /* Lightbox ------------------------------------------------------------------ */
  const show = (i: number) => {
    opener.current = document.activeElement as HTMLElement;
    setBox(i);
    setOpen(true);
  };
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const step = useCallback((by: number) => {
    setDir(by > 0 ? 1 : -1);
    setBox((b) => (b + by + n) % n);
  }, [n]);

  const close = useCallback(() => {
    setOpen(false);
    goTo(box);
    opener.current?.focus?.();
  }, [box, goTo]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const cur = images[box];
  const near = [images[(box + 1) % n], images[(box - 1 + n) % n]];

  return (
    <div className="pgal" role="region" aria-roledescription="carousel" aria-label={`${title} photographs`}>
      <ul className="pgal__track" role="list" ref={track} tabIndex={0} onKeyDown={onTrackKey} aria-label="Scroll to browse photographs">
        {images.map((image, i) => (
          <li key={image.name} className="pgal__slide" data-i={i} aria-current={i === active ? "true" : undefined}>
            <button type="button" className="pgal__open" onClick={() => show(i)} aria-label={`Enlarge photograph ${i + 1} of ${n}: ${image.alt}`}>
              <img
                src={srcOf(image)}
                srcSet={srcSet(image)}
                sizes="(min-width: 1200px) 68vw, (min-width: 700px) 80vw, 88vw"
                width={image.w}
                height={image.h}
                alt=""
                loading={i < 2 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                decoding="async"
                draggable={false}
              />
              <span className="pgal__zoom" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
                </svg>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="pgal__bar">
        <p className="pgal__count" aria-live="polite">
          <strong>{String(active + 1).padStart(2, "0")}</strong> / {String(n).padStart(2, "0")}
        </p>
        <div className="pgal__dots" aria-hidden="true">
          {images.map((image, i) => (
            <span key={image.name} className={i === active ? "is-on" : undefined} />
          ))}
        </div>
        <div className="pgal__nav">
          <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous photograph">
            <Arrow dir="prev" />
          </button>
          <button type="button" onClick={() => goTo(active + 1)} disabled={active === n - 1} aria-label="Next photograph">
            <Arrow dir="next" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="lbx"
        aria-label={`${title} – photograph viewer`}
        onClose={() => setOpen(false)}
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        {open && (
          <div
            className="lbx__inner"
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (touchX.current == null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          >
            <figure className={`lbx__figure ${dir > 0 ? "from-right" : "from-left"}`} key={cur.name}>
              <img src={srcOf(cur)} srcSet={srcSet(cur)} sizes="100vw" width={cur.w} height={cur.h} alt={cur.alt} decoding="async" draggable={false} />
            </figure>
            <button type="button" className="lbx__btn lbx__close" onClick={close} aria-label="Close viewer" autoFocus>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
            {n > 1 && (
              <>
                <button type="button" className="lbx__btn lbx__prev" onClick={() => step(-1)} aria-label="Previous photograph"><Arrow dir="prev" /></button>
                <button type="button" className="lbx__btn lbx__next" onClick={() => step(1)} aria-label="Next photograph"><Arrow dir="next" /></button>
              </>
            )}
            <p className="lbx__count" aria-live="polite">{box + 1} / {n}</p>
            <div className="lbx__preload" aria-hidden="true">
              {near.map((p) => (
                <img key={p.name} src={srcOf(p)} alt="" decoding="async" />
              ))}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
