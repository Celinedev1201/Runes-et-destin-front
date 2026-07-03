import { useEffect, useState } from "react";
import heroVideo from "../../../assets/critical/video_site.mp4";

export default function HomeVideo() {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia("(min-width: 1024px)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const updateDisplay = () => {
      setIsDesktop(mediaQuery.matches);
    };

    updateDisplay();
    mediaQuery.addEventListener("change", updateDisplay);

    return () => {
      mediaQuery.removeEventListener("change", updateDisplay);
    };
  }, []);

  if (!isDesktop) {
    return null;
  }

  return (
    <div className="absolute inset-0">
      <video
        autoPlay
        aria-hidden="true"
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover object-top"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
    </div>
  );
}
