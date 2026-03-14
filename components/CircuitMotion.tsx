/**
 * Circuit Motion Component
 *
 * Description:
 * This component renders an animated SVG circuit board background using Framer Motion.
 * It features animated path drawing and pulsing circles at path endpoints,
 * creating a tech-themed visual effect for the hero section.
 *
 * TODO:
 * - [ ] Add color customization props (allow different themes)
 * - [ ] Implement performance optimization for lower-end devices
 * - [ ] Add option to disable animations (accessibility)
 * - [ ] Create different circuit patterns (variations)
 * - [ ] Add interactive hover effects on circuit paths
 * - [ ] Implement random path generation algorithm
 * - [ ] Add particle effects along the paths
 * - [ ] Optimize for reduced motion preferences
 */

"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// SVG circuit path data
const circuitPaths = [
  "M38 40 H231", // Line 1
  "M0 80 H193 V200",
  "M0 120 H77",
  "M0 200 H116 V160",
  "M0 240 H154",
  "M0 320 H193 V280",
  "M0 400 H77 V480 H231",
  "M116 400 H231 V320", // Line 8
  "M0 560 H193",
  "M308 600 V480 H347",
  "M462 600 V520 H347",
  "M500 600 V480",
  "M539 600 V520 H654",
  "M693 600 V480 H654",
  "M1000 560 H808",
  "M1000 400 H924 V480 H770",
  "M885 400 H770 V320", // Line 17
  "M1000 320 H808 V280",
  "M1000 240 H847",
  "M1000 200 H885 V160",
  "M1000 120 H924",
  "M1000 80 H808 V200",
  "M962 40 H770", // Line 23
  "M693 0 V120 H654",
  "M539 0 V80 H654",
  "M500 0 V120",
  "M462 0 V80 H347",
  "M308 0 V120 H347",
];

// Indices that need two pulses (start and end)
const doublePulseIndices = [0, 7, 16, 22];

// Motion variants
const strokeVariants: Variants = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: {
      duration: 3,
      ease: [0.42, 0, 0.58, 1],
      repeat: Infinity,
      repeatType: "loop",
      delay: 0,
      repeatDelay: 1.5,
    },
  },
};

const pulseVariants: Variants = {
  animate: {
    scale: [0.8, 2, 0.8],
    opacity: [0, 1, 0],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      repeatType: "loop",
      ease: "easeInOut",
      delay: 3,
      repeatDelay: 3,
    },
  },
};

export default function CircuitMotion() {
  const [pulsePositions, setPulsePositions] = useState<
    { start: { x: number; y: number }; end: { x: number; y: number } }[]
  >([]);

  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const calc = () => {
      const positions = pathRefs.current.map((path) => {
        if (!path) return { start: { x: 0, y: 0 }, end: { x: 0, y: 0 } };
        const len = path.getTotalLength();
        return {
          start: path.getPointAtLength(0),
          end: path.getPointAtLength(len),
        };
      });
      setPulsePositions(positions);
    };

    calc();

    // Recompute when SVG resizes
    const ro = new ResizeObserver(calc);
    if (svgRef.current) ro.observe(svgRef.current);

    // Also recalc on orientation change
    window.addEventListener("orientationchange", calc);

    return () => {
      ro.disconnect();
      window.removeEventListener("orientationchange", calc);
    };
  }, []);

  return (
    <svg
      viewBox="0 0 1000 600"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        opacity: 0.1,
        pointerEvents: "none",
      }}
    >
      {circuitPaths.map((d, index) => (
        <g key={index}>
          <motion.path
            ref={(el) => {
              pathRefs.current[index] = el;
            }}
            d={d}
            stroke="#6EACDA"
            strokeWidth={2.5}
            fill="none"
            variants={strokeVariants}
            initial="hidden"
            animate="visible"
          />
          {pulsePositions[index] && (
            <>
              <motion.circle
                cx={pulsePositions[index].end.x}
                cy={pulsePositions[index].end.y}
                r="6"
                fill="#6EACDA"
                variants={pulseVariants}
                animate="animate"
              />
              {doublePulseIndices.includes(index) && (
                <motion.circle
                  cx={pulsePositions[index].start.x}
                  cy={pulsePositions[index].start.y}
                  r="6"
                  fill="#6EACDA"
                  variants={pulseVariants}
                  animate="animate"
                />
              )}
            </>
          )}
        </g>
      ))}
    </svg>
  );
}
