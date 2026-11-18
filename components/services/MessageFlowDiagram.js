"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import styles from "./ServicesHero.module.css";

// # Keep the original four-stage story, using the same blue family at every stage.
const channels = ["Email", "Social", "Web", "App"];

export default function MessageFlowDiagram() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, amount: 0.2 });
    const reduceMotion = useReducedMotion();

    // # Reveal each stage once. Reduced-motion visitors see the complete flow immediately.
    const reveal = (delay) => ({
        initial: { opacity: 0, y: reduceMotion ? 0 : 16 },
        animate: isInView ? { opacity: 1, y: 0 } : {},
        transition: { duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay },
    });

    return (
        <div ref={containerRef} className={styles.diagram}>
            <div className={styles.diagramHeader}>
                <span className={styles.liveLabel}>
                    <span className={styles.statusDot} />
                    THE GROWTH ENGINE
                </span>
                <span className={styles.diagramIndex}>STRATEGY / IN MOTION</span>
            </div>

            {/* # Flexible tracks prevent the fixed-width panels from clipping inside the hero. */}
            <div className={styles.flow}>
                <motion.div {...reveal(0.15)} className={styles.stage}>
                    <div className={styles.stageLabel}><span>01</span> DISCOVER</div>
                    <div className={styles.flowCard}>
                        <span className={styles.microLabel}>FIND THE FRICTION</span>
                        <h3>Growth barriers</h3>
                        <p>Understand what holds your business back.</p>
                        <div className={styles.signalField} aria-hidden="true">
                            {[18, 52, 30, 70, 40, 60, 24, 46].map((height, index) => (
                                <motion.span
                                    key={index}
                                    style={{ height: `${height}%` }}
                                    animate={isInView && !reduceMotion ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.7 }}
                                    transition={{ duration: 3, delay: index * 0.18, repeat: Infinity }}
                                />
                            ))}
                        </div>
                        <span className={styles.cardFootnote}>INSIGHT BEFORE ACTION</span>
                    </div>
                </motion.div>

                <div className={styles.connector} aria-hidden="true"><span /></div>

                <motion.div {...reveal(0.4)} className={styles.stage}>
                    <div className={styles.stageLabel}><span>02</span> COMPOSE</div>
                    <div className={`${styles.flowCard} ${styles.strategyCard}`}>
                        <div className={styles.cardHeading}>
                            <span className={styles.microLabel}>BUILT AROUND YOU</span>
                            <span className={styles.smallCross} aria-hidden="true">+</span>
                        </div>
                        <h3>One clear strategy.</h3>
                        <p>The right message. The right experience.</p>
                        <div className={styles.strategyLayers}>
                            {["Brand & positioning", "Digital experience", "Growth & acquisition"].map((label, index) => (
                                <div key={label}><span>0{index + 1}</span>{label}</div>
                            ))}
                        </div>
                        <span className={styles.assembled}><span /> CONNECTED BY DESIGN</span>
                    </div>
                </motion.div>

                <div className={styles.connector} aria-hidden="true"><span /></div>

                <motion.div {...reveal(0.65)} className={styles.stage}>
                    <div className={styles.stageLabel}><span>03</span> REFINE</div>
                    <div className={styles.validation}>
                        <div className={styles.testNode}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6m-5 0v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8" />
                            </svg>
                        </div>
                        <span>TEST</span>
                        <div className={styles.validationLine} />
                        <div className={`${styles.testNode} ${styles.activeNode}`}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                                <circle cx="12" cy="12" r="8" /><path strokeLinecap="round" strokeLinejoin="round" d="m8 12 3 3 5-6" />
                            </svg>
                        </div>
                        <span>OPTIMIZE</span>
                    </div>
                </motion.div>

                <div className={styles.connector} aria-hidden="true"><span /></div>

                <motion.div {...reveal(0.9)} className={styles.stage}>
                    <div className={styles.stageLabel}><span>04</span> ACTIVATE</div>
                    <div className={styles.channels}>
                        {channels.map((channel, index) => (
                            <div key={channel} className={styles.channel}>
                                <span className={styles.channelSymbol} aria-hidden="true">{["@", "#", "</>", "↗"][index]}</span>
                                <span>{channel}</span>
                                <span className={styles.channelDot} />
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* # This is an illustrative service workflow, rather than live customer metrics. */}
            <div className={styles.diagramFooter}>
                <span className={styles.footerMark} aria-hidden="true">↗</span>
                <span>Different disciplines. <strong>One direction.</strong></span>
                <span className={styles.footerLine} />
            </div>
        </div>
    );
}
