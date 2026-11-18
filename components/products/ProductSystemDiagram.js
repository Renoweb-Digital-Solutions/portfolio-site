"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { productCatalog } from "./productCatalog";

// # Product nodes use SVG coordinates so their placement cannot be overwritten by animation transforms.
const nodeLayout = [
    {
        detail: "STRATEGIZE / SCALE",
        x: 24,
        y: 70,
        path: "M340 245C340 117 300 117 244 117",
    },
    {
        detail: "TRANSFORM / ACCELERATE",
        x: 436,
        y: 70,
        path: "M340 245C340 117 380 117 436 117",
    },
    {
        detail: "AUDIT / UNDERSTAND",
        x: 24,
        y: 330,
        path: "M340 245C340 377 300 377 244 377",
    },
    {
        detail: "DISCOVER / QUALIFY",
        x: 436,
        y: 330,
        path: "M340 245C340 377 380 377 436 377",
    },
];

// # Reuse catalog names and logos so a future rename stays consistent throughout the page.
const nodes = productCatalog.map((product, index) => ({
    ...nodeLayout[index],
    name: product.name,
    logo: product.logo,
    letter: product.name[0],
}));

export default function ProductSystemDiagram() {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount: 0.15 });
    const reduceMotion = useReducedMotion();
    const isAnimating = isInView && !reduceMotion;

    return (
        <div ref={ref} className="relative w-full">
            <svg
                viewBox="0 0 680 490"
                className="relative h-auto w-full"
                role="img"
                aria-label="Renoweb product constellation: Gromentum for scaling, Quantum Accelerator for growth, Flawdits for audits, and SimpLeads for prospect qualification."
            >
                {/* # Always-visible paths explain the system; traveling packets add continuous activity in view. */}
                <circle cx="340" cy="245" r="155" fill="none" stroke="#308fef" strokeOpacity="0.12" />
                <motion.circle
                    cx="340"
                    cy="245"
                    r="185"
                    fill="none"
                    stroke="#4ec8ef"
                    strokeOpacity="0.25"
                    strokeDasharray="1 15"
                    animate={{ strokeDashoffset: isAnimating ? [0, -160] : 0 }}
                    transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                />
                {nodes.map((node, index) => (
                    <g key={node.name}>
                        <path d={node.path} fill="none" stroke="#308fef" strokeOpacity="0.35" strokeWidth="1.2" />
                        {isAnimating && (
                            <circle r="3.5" fill="#4ec8ef">
                                <animateMotion path={node.path} dur="3.6s" begin={`${-index * 0.9}s`} repeatCount="indefinite" />
                                <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur="3.6s" begin={`${-index * 0.9}s`} repeatCount="indefinite" />
                            </circle>
                        )}
                        <motion.rect
                            x={node.x}
                            y={node.y}
                            width="220"
                            height="94"
                            rx="14"
                            fill="#191919"
                            fillOpacity="0.85"
                            stroke="#308fef"
                            animate={{ strokeOpacity: isAnimating ? [0.25, 0.8, 0.25] : 0.4 }}
                            transition={{ duration: 3.6, delay: index * 0.9, repeat: Infinity }}
                        />
                        <rect x={node.x + 16} y={node.y + 16} width="30" height="30" rx="7" fill="#308fef" fillOpacity="0.12" />
                        {node.logo ? (
                            <image href={node.logo} x={node.x + 20} y={node.y + 20} width="22" height="22" />
                        ) : (
                            <text x={node.x + 31} y={node.y + 36} textAnchor="middle" fill="#4ec8ef" fontSize="16" fontWeight="700">{node.letter}</text>
                        )}
                        <text x={node.x + 56} y={node.y + 36} fill="#f1f5f9" fontSize={node.name === "Quantum Accelerator" ? 12 : 15} fontWeight="600">
                            {node.name}
                        </text>
                        <text x={node.x + 17} y={node.y + 71} fill="#4ec8ef" fillOpacity="0.8" fontFamily="monospace" fontSize="9" letterSpacing="1">
                            {node.detail}
                        </text>
                    </g>
                ))}

                {/* # The center is a product-family mark, not an implied shared login or integration. */}
                <motion.rect
                    x="286"
                    y="191"
                    width="108"
                    height="108"
                    rx="24"
                    fill="none"
                    stroke="#4ec8ef"
                    animate={isAnimating ? { opacity: [0.3, 0], scale: [1, 1.45] } : { opacity: 0.15, scale: 1 }}
                    style={{ transformOrigin: "340px 245px" }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: "easeOut" }}
                />
                <rect x="286" y="191" width="108" height="108" rx="24" fill="#191919" stroke="#4ec8ef" strokeOpacity="0.6" />
                <image href="/renoweb_logo_2.png" x="316" y="205" width="48" height="48" />
                <text x="340" y="274" textAnchor="middle" fill="#4ec8ef" fontSize="9" fontFamily="monospace" letterSpacing="2">RENOWEB</text>
                <text x="340" y="470" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace" letterSpacing="2">
                    FOUR PRODUCTS. BUILT WITH PURPOSE.
                </text>
            </svg>
        </div>
    );
}
