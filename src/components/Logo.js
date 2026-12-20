import React, { useEffect, useState } from "react";
import { Water } from "@paper-design/shaders-react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(REDUCED_MOTION_QUERY).matches
  );

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = (e) => setReduced(e.matches);
    // Safari < 14 only supports the deprecated addListener.
    if (query.addEventListener) {
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    }
    query.addListener(onChange);
    return () => query.removeListener(onChange);
  }, []);

  return reduced;
}

// The oasis wordmark rendered through Paper's Water shader (rippling highlight).
export default function Logo() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div role="img" aria-label="oasis" className="h-9 w-[188px] shrink-0">
      <Water
        speed={reducedMotion ? 0 : 0.37}
        frame={861452.0319982935}
        size={1}
        highlights={0}
        layering={0}
        edges={0}
        waves={0.28}
        caustic={0}
        scale={1}
        fit="contain"
        image="/logo-water.webp"
        colorBack="#00000000"
        colorHighlight="#FFFFFF"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
}
