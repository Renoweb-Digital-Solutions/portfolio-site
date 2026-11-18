"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import styles from "./Products.module.css";

// # These labels describe each product's workflow; they are not simulated live customer data.
const previewSteps = {
    flawdits: ["Audit", "Prioritize", "Report"],
    simpleads: ["Discover", "Score", "Export"],
    gromentum: ["Listen", "Plan", "Scale"],
    quantum: ["Realign", "Transform", "Grow"],
};

function FrameworkPreview({ product }) {
    const isGromentum = product.id === "gromentum";

    return (
        <div className={styles.frameworkPreview}>
            {/* # Reuse the established logos; code-native orbits give them a product-stage treatment. */}
            <div className={styles.previewGrid} aria-hidden="true" />
            <div className={styles.logoOrbit} aria-hidden="true" />
            <div className={styles.frameworkLogo}>
                <Image
                    src={product.logo}
                    alt=""
                    width={116}
                    height={116}
                    className="h-full w-full object-contain"
                />
            </div>
            <span className={styles.visualAnnotation}>
                {isGromentum
                    ? "A SYSTEM FOR YOUR NEXT STAGE"
                    : "REMOVE THE BARRIERS TO GROWTH"}
            </span>
            <div className={styles.stageTrack} aria-hidden="true">
                {Array.from({ length: isGromentum ? 7 : 8 }, (_, index) => (
                    <span key={index} style={{ animationDelay: `${index * 0.28}s` }} />
                ))}
            </div>
        </div>
    );
}

export default function ProductCard({ product, index }) {
    const cardRef = useRef(null);
    const reduceMotion = useReducedMotion();
    const isInView = useInView(cardRef, { amount: 0.15 });
    const tiltX = useMotionValue(0);
    const tiltY = useMotionValue(0);
    const rotateX = useSpring(tiltX, { stiffness: 130, damping: 20 });
    const rotateY = useSpring(tiltY, { stiffness: 130, damping: 20 });

    // # Tilt only a fine-pointer preview, not its text or links, and reset it when the pointer leaves.
    const updateTilt = (event) => {
        if (reduceMotion || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        tiltX.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -6);
        tiltY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 6);
    };

    const resetTilt = () => {
        tiltX.set(0);
        tiltY.set(0);
    };

    return (
        <motion.article
            ref={cardRef}
            id={product.id}
            className={styles.card}
            data-animated={isInView && !reduceMotion}
            data-product={product.id}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
        >
            {/* # Dashboard screenshots stay intact, with a separate full-size link below each card. */}
            <motion.div
                className={styles.preview}
                onPointerMove={updateTilt}
                onPointerLeave={resetTilt}
                onPointerCancel={resetTilt}
                style={{
                    rotateX: reduceMotion ? 0 : rotateX,
                    rotateY: reduceMotion ? 0 : rotateY,
                    transformPerspective: 900,
                }}
            >
                <div className={styles.windowBar} aria-hidden="true">
                    <div className={styles.windowDots}>
                        <i /><i /><i />
                    </div>
                    <span>
                        {product.image
                            ? `${product.name.toLowerCase()} / workspace`
                            : "renoweb / growth systems"}
                    </span>
                    <span className={styles.windowMark}>↗</span>
                </div>
                {product.image ? (
                    <div className={styles.dashboardPreview}>
                        <Image
                            src={product.image}
                            alt={product.imageAlt}
                            fill
                            sizes="(max-width: 767px) 100vw, 45vw"
                            className={styles.dashboardImage}
                        />
                        {/* # The scanner is a decorative layer; the supplied screenshot stays untouched. */}
                        <div className={styles.dashboardScanner} aria-hidden="true">
                            <span className={styles.scanBeam} />
                            <span className={styles.scanCorner} />
                        </div>
                    </div>
                ) : (
                    <FrameworkPreview product={product} />
                )}
                <div className={styles.previewCaption}>
                    <div className={styles.workflow} aria-hidden="true">
                        {previewSteps[product.id].map((step, stepIndex) => (
                            <span key={step} style={{ animationDelay: `${stepIndex * 1.2}s` }}>
                                <i />{step}
                            </span>
                        ))}
                    </div>
                    <span className={styles.previewCode}>0{index + 1} / RENOWEB</span>
                </div>
            </motion.div>

            <div className={styles.cardBody}>
                <div className={styles.rowEyebrow}>
                    <span className={styles.productNumber}>0{index + 1}</span>
                    <p className={styles.category}>{product.category}</p>
                </div>
                <div className={styles.rowHeading}>
                    {/* # Software logos identify the product while its dashboard remains the main preview. */}
                    {product.image && product.logo && (
                        <Image
                            src={product.logo}
                            alt=""
                            width={36}
                            height={36}
                            className="h-9 w-9 shrink-0 object-contain"
                        />
                    )}
                    <h2 className={styles.productName}>{product.name}</h2>
                    <div className={styles.badges}>
                        {product.suite && <span className={styles.suiteBadge}>{product.suite}</span>}
                        {product.status && <span className={styles.betaBadge}>{product.status}</span>}
                    </div>
                </div>
                <p className={styles.tagline}>{product.tagline}</p>
                <p className={styles.description}>{product.summary}</p>

                {/* # Native disclosure keeps every original detail available without forcing a long scroll. */}
                <details className={styles.productDetails}>
                    <summary>
                        <span className={styles.detailsClosed}>Inside {product.name}</span>
                        <span className={styles.detailsOpen}>Close details</span>
                        <span className={styles.detailsPlus} aria-hidden="true">+</span>
                    </summary>
                    <div className={styles.detailsContent}>
                        <p className={styles.description}>{product.description}</p>
                        <ul className={styles.features} aria-label={`${product.name} features`}>
                            {product.features.map((feature) => (
                                <li key={feature}>
                                    <span aria-hidden="true" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <p className={styles.bestFor}>
                            <span>BUILT FOR</span>
                            {product.bestFor}
                        </p>
                    </div>
                </details>

                {/* # Real destinations use anchors; existing internal product pages retain client navigation. */}
                <div className={styles.cardBottom}>
                    <div className={styles.cardActions}>
                        {product.external ? (
                            <a
                                href={product.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.productLink}
                            >
                                {product.cta}
                                <span aria-hidden="true">↗</span>
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        ) : (
                            <Link href={product.link} className={styles.productLink}>
                                {product.cta}
                                <span aria-hidden="true">↗</span>
                            </Link>
                        )}
                        {product.image && (
                            <a
                                href={product.image}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.previewLink}
                            >
                                View dashboard
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </motion.article>
    );
}
