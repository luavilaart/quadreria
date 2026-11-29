import { useEffect, useRef } from "react";

/**
 * Page banner with the quadreria wordmark baked into the video.
 * - video="rooms" (home): rooms through history, logo centered.
 * - video="about" (About, How it works): textile close-ups and studio scenes, logo on the right.
 *   Each set lives in public/hero as <name>-768/-1536 .webm/.mp4 plus <name>-poster.webp.
 * Shown at its true 1536 × 424 shape at every width so the wordmark is never cropped.
 * - Phones get a 768px-wide file; wider screens get the full 1536px one.
 * - The still poster shows until the video plays, and stays for reduced motion.
 * - Pass heading={false} on pages that have their own h1.
 * - Playback starts only after hydration, and pauses while the banner is off screen.
 */
export type HeroVideoName = "rooms" | "about";

export function HeroVideo({
  label,
  heading = true,
  video: name = "rooms",
}: {
  label: string;
  heading?: boolean;
  video?: HeroVideoName;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const sync = () => {
      if (reduce.matches || !visible) video.pause();
      else void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting; sync(); });
    observer.observe(video);
    reduce.addEventListener("change", sync);
    sync();
    return () => { observer.disconnect(); reduce.removeEventListener("change", sync); };
  }, [name]);

  return (
    <section className="bg-ink">
      {heading ? <h1 className="sr-only">{label}</h1> : null}
      <div className="relative mx-auto aspect-[1536/424] w-full max-w-[1920px] overflow-hidden">
        <video
          key={name}
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          poster={`/hero/${name}-poster.webp`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        >
          <source src={`/hero/${name}-768.webm`} type="video/webm" media="(max-width: 767px)" />
          <source src={`/hero/${name}-768.mp4`} type="video/mp4" media="(max-width: 767px)" />
          <source src={`/hero/${name}-1536.webm`} type="video/webm" />
          <source src={`/hero/${name}-1536.mp4`} type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
