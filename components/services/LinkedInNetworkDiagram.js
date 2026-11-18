"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

// # SVG coordinates keep node placement separate from animation transforms.
// # This prevents scale/opacity animations from collapsing positioned nodes into the center.
const center = { x: 260, y: 220 };
const capabilities = [
    { title: "Authority", detail: "Profile & positioning", symbol: "01" },
    { title: "Content", detail: "Thought leadership", symbol: "02" },
    { title: "Engagement", detail: "Build connections", symbol: "03" },
    { title: "Inbound", detail: "Start conversations", symbol: "04" },
    { title: "Outreach", detail: "Reach the right people", symbol: "05" },
    { title: "Insights", detail: "Refine your strategy", symbol: "06" },
].map((capability, index) => {
    const angle = ((index * 60 - 90) * Math.PI) / 180;

    return {
        ...capability,
        x: Number((center.x + 156 * Math.cos(angle)).toFixed(2)),
        y: Number((center.y + 156 * Math.sin(angle)).toFixed(2)),
    };
});

export default function LinkedInNetworkDiagram() {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.2 });
    const reduceMotion = useReducedMotion();
    const isAnimating = isInView && !reduceMotion;

    return (
        <div ref={ref} className="relative mx-auto w-full max-w-[540px]">
            <div className="pointer-events-none absolute inset-[15%] rounded-full bg-[#023dbb]/15 blur-[60px]" />
            <svg
                viewBox="0 0 520 470"
                className="relative block h-auto w-full overflow-visible"
                role="img"
                aria-label="LinkedIn growth network connecting authority, content, engagement, inbound leads, outreach, and insights."
            >
                {/* # Keep the full network visible when paused or when reduced motion is preferred. */}
                <g fill="none" stroke="#308fef">
                    <circle cx={center.x} cy={center.y} r="156" strokeOpacity="0.15" />
                    <circle cx={center.x} cy={center.y} r="114" strokeOpacity="0.08" />
                    <motion.circle
                        cx={center.x}
                        cy={center.y}
                        r="190"
                        strokeOpacity="0.25"
                        strokeDasharray="2 14"
                        animate={{ strokeDashoffset: isAnimating ? [0, -160] : 0 }}
                        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                    />
                </g>

                {/* # Staggered packets move out to each capability and return to the central system. */}
                {capabilities.map((capability, index) => (
                    <g key={capability.title}>
                        <line
                            x1={center.x}
                            y1={center.y}
                            x2={capability.x}
                            y2={capability.y}
                            stroke="#308fef"
                            strokeOpacity="0.3"
                            strokeWidth="1"
                        />
                        <motion.circle
                            r="3.5"
                            fill="#4ec8ef"
                            animate={isAnimating ? {
                                cx: [center.x, capability.x, capability.x, center.x],
                                cy: [center.y, capability.y, capability.y, center.y],
                                opacity: [0, 1, 1, 0],
                            } : { cx: capability.x, cy: capability.y, opacity: 0 }}
                            transition={{
                                duration: 4,
                                delay: index * 0.45,
                                repeat: Infinity,
                                ease: "easeInOut",
                                times: [0, 0.4, 0.6, 1],
                            }}
                        />
                        <motion.circle
                            cx={capability.x}
                            cy={capability.y}
                            fill="none"
                            stroke="#4ec8ef"
                            animate={isAnimating ? {
                                r: [24, 36, 24],
                                opacity: [0.15, 0.6, 0.15],
                            } : { r: 27, opacity: 0.3 }}
                            transition={{ duration: 4, delay: index * 0.45, repeat: Infinity }}
                        />
                        <circle
                            cx={capability.x}
                            cy={capability.y}
                            r="23"
                            fill="#0b1c30"
                            stroke="#308fef"
                            strokeOpacity="0.65"
                        />
                        <text
                            x={capability.x}
                            y={capability.y + 4}
                            textAnchor="middle"
                            fill="#4ec8ef"
                            fontFamily="monospace"
                            fontSize="11"
                        >
                            {capability.symbol}
                        </text>
                        <text
                            x={capability.x}
                            y={capability.y + 47}
                            textAnchor="middle"
                            fill="#d7e6f6"
                            fontSize="13"
                            fontWeight="500"
                        >
                            {capability.title}
                        </text>
                        <text
                            x={capability.x}
                            y={capability.y + 63}
                            textAnchor="middle"
                            fill="#718ba5"
                            fontSize="9"
                        >
                            {capability.detail}
                        </text>
                    </g>
                ))}

                {/* # A repeating broadcast ring makes the central hub visibly active without moving its logo. */}
                <motion.circle
                    cx={center.x}
                    cy={center.y}
                    fill="none"
                    stroke="#4ec8ef"
                    animate={isAnimating ? { r: [42, 100], opacity: [0.45, 0] } : { r: 49, opacity: 0.2 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                />
                <circle cx={center.x} cy={center.y} r="44" fill="#071625" stroke="#4ec8ef" strokeOpacity="0.65" />
                <circle cx={center.x} cy={center.y} r="36" fill="#308fef" fillOpacity="0.15" />
                <image href="/service_logos/LINKEDIN_OS.png" x="244" y="204" width="32" height="32" />
                <text x="260" y="286" textAnchor="middle" fill="#4ec8ef" fontFamily="monospace" fontSize="8" letterSpacing="2">
                    LINKEDIN OS
                </text>
            </svg>
            <p className="-mt-2 text-center text-[10px] font-mono uppercase tracking-[0.18em] text-[#718ba5]">
                From visibility to opportunity
            </p>
        </div>
    );
}
