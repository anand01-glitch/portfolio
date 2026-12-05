import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/* Cursor-reactive 3D architectural geometry & technical grid composition */
export default function HeroBlueprint() {
  const containerRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 50 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  const shiftX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 160,
    damping: 24,
  });
  const shiftY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-12, 12]), {
    stiffness: 160,
    damping: 24,
  });

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    setCoords({
      x: Math.round((nx + 0.5) * 100),
      y: Math.round((ny + 0.5) * 100),
    });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setCoords({ x: 50, y: 50 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full select-none"
      style={{ perspective: 1200 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative border border-[#292D34] bg-[#12151A] p-5 sm:p-7"
      >
        {/* Architectural Corner Marks */}
        <span className="absolute -left-px -top-px h-3 w-3 border-l border-t border-[#E58B55]" />
        <span className="absolute -right-px -top-px h-3 w-3 border-r border-t border-[#E58B55]" />
        <span className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[#E58B55]" />
        <span className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[#E58B55]" />

        {/* Header Spec */}
        <div className="flex items-center justify-between border-b border-[#292D34] pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9298A1]">
          <span>FIG. 01 — ARCHITECTURAL SCHEMATIC</span>
          <span className="text-[#E58B55]">
            X:{String(coords.x).padStart(2, '0')} · Y:{String(coords.y).padStart(2, '0')}
          </span>
        </div>

        {/* Isometric 3D Geometry & Technical Grid */}
        <div className="relative my-5 aspect-[4/3] w-full overflow-hidden border border-[#292D34] bg-[#0B0D10]">
          <svg
            viewBox="0 0 420 315"
            className="h-full w-full"
            role="img"
            aria-label="Interactive isometric technical geometry"
          >
            <defs>
              <pattern id="darkTechGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="#292D34"
                  strokeOpacity="0.65"
                  strokeWidth="0.75"
                />
              </pattern>
            </defs>

            <rect width="420" height="315" fill="url(#darkTechGrid)" />

            {/* Crosshairs */}
            <line x1="210" y1="0" x2="210" y2="315" stroke="#292D34" strokeWidth="1" />
            <line x1="0" y1="157.5" x2="420" y2="157.5" stroke="#292D34" strokeWidth="1" />

            {/* Base Isometric Frame */}
            <motion.g
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.2 }}
            >
              <polygon
                points="210,44 342,110 210,176 78,110"
                fill="#12151A"
                fillOpacity="0.85"
                stroke="#F1F0EC"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <polygon
                points="210,139 342,205 210,271 78,205"
                fill="#181C22"
                fillOpacity="0.9"
                stroke="#F1F0EC"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
            </motion.g>

            {/* Vertical Structural Connectors */}
            {[
              [210, 44, 210, 139],
              [342, 110, 342, 205],
              [78, 110, 78, 205],
              [210, 176, 210, 271],
            ].map(([x1, y1, x2, y2], idx) => (
              <motion.line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#9298A1"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="3 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, delay: 0.35 + idx * 0.08 }}
              />
            ))}

            {/* Cursor-Reactive Elevated Plane */}
            <motion.g style={{ x: shiftX, y: shiftY }}>
              <polygon
                points="210,92 316,145 210,198 104,145"
                fill="#181C22"
                stroke="#E58B55"
                strokeWidth="1.4"
              />
              <motion.path
                d="M 142 145 L 210 111 L 278 145 L 210 179 Z"
                fill="none"
                stroke="#F1F0EC"
                strokeOpacity="0.55"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.5 }}
              />
              {/* Precision Focal Node */}
              <rect x="206" y="141" width="8" height="8" fill="#E58B55" />
            </motion.g>

            <g className="font-mono text-[9px]" fill="#9298A1">
              <text x="16" y="24">01 // INTERFACE LAYER</text>
              <text x="276" y="298">02 // DATA &amp; LOGIC</text>
            </g>
          </svg>

          <div className="absolute bottom-3 left-3 border border-[#292D34] bg-[#12151A]/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F1F0EC]">
            CSE (Data Science) · 2023–2027
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="grid grid-cols-3 gap-3 pt-1 font-mono text-[10px] uppercase tracking-wider text-[#9298A1]">
          <div className="border-t border-[#292D34] pt-2.5">
            <span className="block text-[#F1F0EC] font-medium">React &amp; UI</span>
            <span>Frontend</span>
          </div>
          <div className="border-t border-[#292D34] pt-2.5">
            <span className="block text-[#F1F0EC] font-medium">Python &amp; ML</span>
            <span>Data Systems</span>
          </div>
          <div className="border-t border-[#292D34] pt-2.5">
            <span className="block text-[#E58B55] font-medium">05 Works</span>
            <span>Case Studies</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
