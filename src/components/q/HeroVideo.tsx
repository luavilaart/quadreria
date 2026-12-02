import { useEffect, useRef, useState } from "react";

/**
 * Home banner: rooms through history, with the quadreria wordmark baked into the video.
 * Shown at its true 1536 × 424 shape at every width so the wordmark is never cropped.
 * - Phones get a 768px-wide file; wider screens get the full 1536px one.
 * - The still poster shows until the video plays, and stays for reduced motion.
 * - Pass heading={false} on pages that have their own h1.
 * - Playback starts only after hydration, and pauses while the banner is off screen.
 */
export function HeroVideo({ label, heading = true, variant = "rooms" }: { label: string; heading?: boolean; variant?: "rooms" | "embroidery" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const prefix = variant === "embroidery" ? "about" : "rooms";

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (reduce.matches || !visible) { video.pause(); setPlaying(false); }
      else void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting; sync(); });
    observer.observe(video);
    reduce.addEventListener("change", sync);
    sync();
    return () => { observer.disconnect(); reduce.removeEventListener("change", sync); };
  }, [variant]);

  return (
    <section className="bg-ink">
      {heading ? <h1 className="sr-only">{label}</h1> : null}
      <div className="relative mx-auto aspect-[1536/424] w-full max-w-[1920px] overflow-hidden">
        <video
          key={variant}
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          poster={`/hero/${prefix}-poster.webp`}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        >
          <source src={`/hero/${prefix}-768.webm`} type="video/webm" media="(max-width: 767px)" />
          <source src={`/hero/${prefix}-768.mp4`} type="video/mp4" media="(max-width: 767px)" />
          <source src={`/hero/${prefix}-1536.webm`} type="video/webm" />
          <source src={`/hero/${prefix}-1536.mp4`} type="video/mp4" />
        </video>
        {!playing && <img src={`/hero/${prefix}-poster.webp`} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />}
      </div>
    </section>
  );
}
