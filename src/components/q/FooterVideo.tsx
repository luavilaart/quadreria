import { useEffect, useRef } from "react";

export function FooterVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      if (reduce.matches || !visible) {
        video.pause();
        if (reduce.matches) video.load();
      } else void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    observer.observe(video);
    reduce.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  return (
    <div className="aspect-square w-full max-w-20 overflow-hidden rounded-lg sm:max-w-[140px] sm:rounded-xl">
      <video ref={ref} className="h-full w-full object-contain" muted loop playsInline
        poster="/footer/quadreria-square-dot-poster.webp" preload="none" aria-hidden="true"
        tabIndex={-1} disablePictureInPicture>
        <source src="/footer/quadreria-square-dot.webm" type="video/webm" />
        <source src="/footer/quadreria-square-dot.mp4" type="video/mp4" />
      </video>
    </div>
  );
}