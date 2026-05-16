import { useEffect, useRef, useCallback } from "react";
import createGlobe from "cobe";
import logo from "../assets/logo.png";

const defaultMarkers = [
  {
    id: "office",
    location: [19.076, 72.8777],
    image: logo,
    caption: "Our Office · Mumbai",
    rotate: -4,
    mapsUrl: "https://maps.google.com/?q=Mumbai+Maharashtra+400001",
  },
];

export function GlobeWeather({ markers = defaultMarkers, className = "", speed = 0.003 }) {
  const canvasRef = useRef(null);
  const globeRef = useRef(null);
  const rafRef = useRef(null);
  const pointerInteracting = useRef(null);
  const dragOffset = useRef({ phi: 0, theta: 0 });
  const phiOffsetRef = useRef(0);
  const thetaOffsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const phiRef = useRef(0);

  const handlePointerDown = useCallback((e) => {
    pointerInteracting.current = { x: e.clientX, y: e.clientY };
    if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
    isPausedRef.current = true;
  }, []);

  const handlePointerUp = useCallback(() => {
    if (pointerInteracting.current !== null) {
      phiOffsetRef.current += dragOffset.current.phi;
      thetaOffsetRef.current += dragOffset.current.theta;
      dragOffset.current = { phi: 0, theta: 0 };
    }
    pointerInteracting.current = null;
    if (canvasRef.current) canvasRef.current.style.cursor = "grab";
    isPausedRef.current = false;
  }, []);

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (pointerInteracting.current !== null) {
        dragOffset.current = {
          phi: (e.clientX - pointerInteracting.current.x) / 300,
          theta: (e.clientY - pointerInteracting.current.y) / 1000,
        };
      }
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [handlePointerUp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Destroy any previous instance before creating a new one
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (globeRef.current) {
      globeRef.current.destroy();
      globeRef.current = null;
    }

    function startGlobe() {
      const width = canvas.offsetWidth;
      if (width === 0) return false;

      globeRef.current = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width, height: width,
        phi: 0, theta: 0.2, dark: 0, diffuse: 1.5,
        mapSamples: 16000, mapBrightness: 9,
        baseColor: [1, 1, 1],
        markerColor: [0.2, 0.4, 0.9],
        glowColor: [0.85, 0.9, 1],
        markerElevation: 0,
        markers: markers.map((m) => ({ location: m.location, size: 0.05, id: m.id })),
        arcs: [], arcColor: [0.5, 0.7, 1],
        arcWidth: 0.5, arcHeight: 0.25, opacity: 0.7,
      });

      function animate() {
        if (!isPausedRef.current) phiRef.current += speed;
        if (globeRef.current) {
          globeRef.current.update({
            phi: phiRef.current + phiOffsetRef.current + dragOffset.current.phi,
            theta: 0.2 + thetaOffsetRef.current + dragOffset.current.theta,
          });
        }
        rafRef.current = requestAnimationFrame(animate);
      }
      rafRef.current = requestAnimationFrame(animate);
      requestAnimationFrame(() => {
        if (canvas) canvas.style.opacity = "1";
      });
      return true;
    }

    if (!startGlobe()) {
      const ro = new ResizeObserver(() => {
        if (startGlobe()) ro.disconnect();
      });
      ro.observe(canvas);
      return () => ro.disconnect();
    }

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (globeRef.current) globeRef.current.destroy();
      rafRef.current = null;
      globeRef.current = null;
    };
  }, [markers, speed]);

  return (
    <>
      {/* SVG noise filter — outside cobe's container to avoid DOM conflicts */}
      <svg width="0" height="0" style={{ position: "absolute", overflow: "hidden" }}>
        <defs>
          <filter id="polaroid-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" result="noise" />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" result="blended" />
            <feComposite in="blended" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
      </svg>

      <div className={`relative aspect-square select-none ${className}`}>
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          style={{
            width: "100%", height: "100%", cursor: "grab", opacity: 0,
            transition: "opacity 1.2s ease", borderRadius: "50%", touchAction: "none",
          }}
        />

        {/* Polaroid cards — CSS Anchor Positioning tracks the marker */}
        {markers.map((m) => (
          <div
            key={m.id}
            onClick={() => window.open(m.mapsUrl, "_blank", "noopener,noreferrer")}
            style={{
              position: "absolute",
              positionAnchor: `--cobe-${m.id}`,
              bottom: "anchor(top)",
              left: "anchor(center)",
              translate: "-50% 0",
              marginBottom: 10,
              background: "#fff",
              padding: "6px 6px 22px",
              borderRadius: "6px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.22), 0 1px 4px rgba(0,0,0,0.12)",
              transform: `rotate(${m.rotate}deg)`,
              pointerEvents: "auto",
              cursor: "pointer",
              opacity: `var(--cobe-visible-${m.id}, 0)`,
              filter: `blur(calc((1 - var(--cobe-visible-${m.id}, 0)) * 8px))`,
              transition: "opacity 0.35s, filter 0.35s",
            }}
          >
            <div style={{ position: "relative", width: 64, height: 64 }}>
              <img
                src={m.image}
                alt={m.caption}
                style={{ display: "block", width: 64, height: 64, objectFit: "contain", padding: "4px", background: "#f8f8f8" }}
              />
              {/* Noise grain via SVG filter */}
              <div
                style={{
                  position: "absolute", inset: 0,
                  backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.12'/%3E%3C/svg%3E\")",
                  backgroundSize: "150px 150px",
                  mixBlendMode: "overlay",
                  pointerEvents: "none",
                }}
              />
              {/* Bottom vignette fade */}
              <div
                style={{
                  position: "absolute", inset: 0,
                  background: "radial-gradient(ellipse at 50% 120%, rgba(0,0,0,0.35) 0%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />
            </div>
            <span style={{
              position: "absolute", bottom: 5, left: 0, right: 0,
              textAlign: "center", fontFamily: "system-ui, sans-serif",
              fontSize: "0.5rem", fontWeight: 600, color: "#444",
              letterSpacing: "0.03em",
            }}>
              {m.caption}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

export default GlobeWeather;
