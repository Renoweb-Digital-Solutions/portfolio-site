"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// # Introduce the two business verticals here; their overview pages hold the full catalog.
const offerings = [
    {
        name: "Services",
        headline: "Strategy meets execution",
        description:
            "From building your brand to engineering your digital presence, we bring strategy, creativity, and technology together to turn your next stage of growth into action.",
        link: "/services",
        tag: "EXPERTISE, CONNECTED",
        image: "/services_studio.png",
        imageAlt:
            "Digital growth studio connecting brand design, web development, and marketing performance",
        cta: "Explore services",
        accentGroup: "cyan",
    },
    {
        name: "Products",
        headline: "Built to move you forward",
        description:
            "Turn ambition into a repeatable system. Our proprietary products and frameworks bring clarity to your strategy, remove growth barriers, and help your business scale with precision.",
        link: "/products",
        tag: "INNOVATION, BUILT IN",
        image: "/qa_mockup.png",
        imageAlt:
            "Quantum Accelerator dashboard showing growth analytics and conversion performance",
        cta: "Explore products",
        accentGroup: "blue",
    },
];

const Our_Products = () => {
    return (
        <section className="relative bg-[#0a0a0f] py-24 sm:py-32 px-6 lg:px-8 overflow-hidden mb-20">
            {/* # Preserve the existing ambient lighting and dark card design. */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="mx-auto max-w-7xl">
                {/* # Give services and products equal prominence before visitors choose a path. */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-16 md:mb-24"
                >
                    <div className="inline-block mb-4">
                        <span className="px-4 py-1.5 bg-white/5 text-gray-300 rounded-full text-xs font-semibold tracking-widest border border-white/10 uppercase">
                            Services &amp; Products
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                        <span className="text-white block mb-2">Built different.</span>
                        <span className="text-gray-500 block">With purpose.</span>
                    </h2>
                    <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-gray-400">
                        Expert services. Purpose-built products. Two ways we help your
                        business build momentum and grow.
                    </p>
                </motion.div>

                {/* # Show both verticals side by side on desktop and stack them on mobile. */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {offerings.map((offering, idx) => (
                        <motion.div
                            key={offering.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7, delay: idx * 0.15, ease: "easeOut" }}
                            className="group relative flex flex-col justify-between bg-gradient-to-b from-[#12121a] to-[#0a0a0f] rounded-[20px] border border-white/5 transition-all duration-500 hover:border-white/10 hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)]"
                        >
                            {/* # Keep the hover glow decorative so the card link stays clickable. */}
                            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[20px]" />

                            <Link
                                href={offering.link}
                                className="absolute inset-0 z-10 rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                            >
                                <span className="sr-only">{offering.cta}</span>
                            </Link>

                            <div className="p-8 pb-0 z-20 pointer-events-none">
                                <div className="mb-6 flex justify-between items-start">
                                    <span
                                        className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-wider border ${
                                            offering.accentGroup === "cyan"
                                            ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                                            : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                                        }`}
                                    >
                                        {offering.tag}
                                    </span>
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-3">
                                    {offering.name} <span className="text-gray-500 font-medium">— {offering.headline}</span>
                                </h3>
                                <p className="text-sm text-gray-400 leading-relaxed max-w-md mb-5">
                                    {offering.description}
                                </p>
                                <span
                                    className={`mb-8 inline-flex items-center gap-2 text-sm font-medium ${
                                        offering.accentGroup === "cyan"
                                            ? "text-cyan-400"
                                            : "text-blue-400"
                                    }`}
                                >
                                    {offering.cta}
                                    <svg
                                        aria-hidden="true"
                                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={1.5}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M4 12h16m-6-6 6 6-6 6"
                                        />
                                    </svg>
                                </span>
                            </div>

                            {/* # Use matching dashboard imagery with the same crop and bottom fade. */}
                            <div className="relative w-full aspect-[16/10] mt-auto px-6 overflow-hidden z-10 pointer-events-none">
                                <motion.div
                                    className="w-full h-full relative rounded-t-xl overflow-hidden border border-white/10 border-b-0 shadow-2xl transition-transform duration-700 ease-out group-hover:-translate-y-2"
                                >
                                    <Image
                                        src={offering.image}
                                        alt={offering.imageAlt}
                                        fill
                                        className="object-cover object-top"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                    {/* # Fade the artwork into the card without obscuring its top details. */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent pointer-events-none opacity-80" />
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Our_Products;
