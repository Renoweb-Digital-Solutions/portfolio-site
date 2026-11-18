"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { productCatalog } from "./productCatalog";
import styles from "./ProductFinder.module.css";

// # Match explicit visitor goals to product capabilities; this is a guide, not an AI recommendation.
const goals = {
    flawdits: {
        label: "Find the gaps in my digital presence",
        short: "Audit & understand",
        steps: ["Audit", "Prioritize", "Improve"],
    },
    simpleads: {
        label: "Find prospects worth reaching out to",
        short: "Discover & qualify",
        steps: ["Discover", "Qualify", "Reach out"],
    },
    gromentum: {
        label: "Build a repeatable growth plan",
        short: "Plan & scale",
        steps: ["Listen", "Strategize", "Scale"],
    },
    quantum: {
        label: "Break through a growth barrier",
        short: "Realign & accelerate",
        steps: ["Realign", "Transform", "Accelerate"],
    },
};

export default function ProductFinder() {
    const [selectedId, setSelectedId] = useState(productCatalog[0].id);
    const reduceMotion = useReducedMotion();
    const product = productCatalog.find((item) => item.id === selectedId);
    const goal = goals[selectedId];

    return (
        <section className={styles.section} aria-labelledby="product-finder-title">
            <div className={styles.intro}>
                <span className={styles.eyebrow}>FIND YOUR STARTING POINT</span>
                <h2 id="product-finder-title">What&apos;s your<br /><span>next move?</span></h2>
                <p>Start with the challenge. Find the product built for it.</p>
            </div>

            <div className={styles.finder}>
                {/* # Native radios provide arrow-key selection and an explicit checked state without custom tab logic. */}
                <fieldset className={styles.options}>
                    <legend className="sr-only">Choose the challenge you want to solve</legend>
                    {productCatalog.map((item, index) => (
                        <label key={item.id} className={styles.option} data-selected={selectedId === item.id}>
                            <input
                                type="radio"
                                name="product-goal"
                                value={item.id}
                                checked={selectedId === item.id}
                                onChange={() => setSelectedId(item.id)}
                                className="sr-only"
                            />
                            <span className={styles.number}>0{index + 1}</span>
                            <span className={styles.optionText}>
                                <small>{goals[item.id].short}</small>
                                <span>{goals[item.id].label}</span>
                            </span>
                            <span className={styles.optionArrow} aria-hidden="true">&#8599;</span>
                        </label>
                    ))}
                </fieldset>

                {/* # Product links remain outside the polite live region so announcements stay concise. */}
                <div className={styles.result}>
                    <div className={styles.resultTop}><span>A GOOD PLACE TO START</span><span className={styles.resultDot} /></div>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={selectedId}
                            initial={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : -8 }}
                            transition={{ duration: reduceMotion ? 0 : 0.22 }}
                        >
                            <div className={styles.identity}>
                                {product.logo ? (
                                    <Image src={product.logo} alt="" width={54} height={54} className={styles.logo} />
                                ) : (
                                    <span className={styles.letter} aria-hidden="true">{product.name[0]}</span>
                                )}
                                <span className={styles.category}>{product.category}</span>
                            </div>
                            <h3>{product.name}</h3>
                            <p className={styles.summary}>{product.summary}</p>
                            <div className={styles.route} aria-label={`${product.name} approach`}>
                                {goal.steps.map((step, index) => (
                                    <span key={step}>
                                        <i aria-hidden="true">0{index + 1}</i>{step}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                    <p className="sr-only" role="status">Selected product: {product.name}. {goal.short}.</p>
                    <div className={styles.actions}>
                        {product.external ? (
                            <a href={product.link} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                                {product.cta}<span aria-hidden="true">&#8599;</span>
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        ) : (
                            <Link href={product.link} className={styles.primary}>
                                {product.cta}<span aria-hidden="true">&#8599;</span>
                            </Link>
                        )}
                        <a href={`#${product.id}`} className={styles.secondary}>See the overview</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
