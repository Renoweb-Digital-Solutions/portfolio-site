"use client"

import Link from 'next/link';
import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ProductCard from './ProductCard';
import ProductFinder from './ProductFinder';
import ProductSystemDiagram from './ProductSystemDiagram';
import { productCatalog } from './productCatalog';
import styles from './Products.module.css';

/* ─── Animation Variants ─── */
const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay: i * 0.15, ease: [0.2, 0.65, 0.3, 0.9] },
    }),
};

const scaleIn = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.7, ease: [0.2, 0.65, 0.3, 0.9] },
    },
};

/* ─── Animated Section Wrapper ─── */
const AnimatedSection = ({ children, className, delay = 0 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.12, delayChildren: delay },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default function MainProductPage() {
    return (
        <div className={`min-h-screen bg-black text-white relative overflow-hidden ${styles.page}`}>
            {/* Animated Background Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[
                    { left: '10%', top: '20%', delay: '0s', duration: '2s' },
                    { left: '25%', top: '60%', delay: '0.3s', duration: '2.5s' },
                    { left: '40%', top: '15%', delay: '0.6s', duration: '3s' },
                    { left: '55%', top: '75%', delay: '0.9s', duration: '2.2s' },
                    { left: '70%', top: '30%', delay: '1.2s', duration: '2.8s' },
                    { left: '85%', top: '50%', delay: '1.5s', duration: '3.2s' },
                    { left: '15%', top: '80%', delay: '1.8s', duration: '2.4s' },
                    { left: '30%', top: '40%', delay: '2.1s', duration: '2.9s' },
                    { left: '45%', top: '90%', delay: '2.4s', duration: '3.5s' },
                    { left: '60%', top: '25%', delay: '2.7s', duration: '2.6s' },
                    { left: '75%', top: '65%', delay: '0.2s', duration: '3.1s' },
                    { left: '90%', top: '10%', delay: '0.5s', duration: '2.3s' },
                    { left: '20%', top: '55%', delay: '0.8s', duration: '2.7s' },
                    { left: '35%', top: '35%', delay: '1.1s', duration: '3.3s' },
                    { left: '50%', top: '70%', delay: '1.4s', duration: '2.1s' },
                    { left: '65%', top: '45%', delay: '1.7s', duration: '2.8s' },
                    { left: '80%', top: '85%', delay: '2.0s', duration: '3.4s' },
                    { left: '5%', top: '50%', delay: '2.3s', duration: '2.5s' },
                    { left: '95%', top: '60%', delay: '2.6s', duration: '3.0s' },
                    { left: '50%', top: '5%', delay: '2.9s', duration: '2.9s' }
                ].map((particle, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-[#4ec8ef] rounded-full animate-pulse"
                        style={{
                            left: particle.left,
                            top: particle.top,
                            animationDelay: particle.delay,
                            animationDuration: particle.duration
                        }}
                    />
                ))}
            </div>

            {/* Gradient Blobs */}
            <div className="absolute top-20 left-0 w-96 h-96 bg-[#4460ef]/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-0 w-96 h-96 bg-[#308fef]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#4ec8ef]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

            {/* # Retain the original star field and gradient pulses beneath the new hero. */}
            <section className={styles.hero} aria-labelledby="products-hero-title">
                <div className={styles.heroInner}>
                    <div className={styles.heroGrid}>
                        <AnimatedSection>
                            <motion.div variants={fadeUp} className={styles.eyebrow}>
                                RENOWEB / OUR PRODUCTS
                            </motion.div>
                            <motion.h1
                                id="products-hero-title"
                                variants={fadeUp}
                                custom={1}
                                className={styles.heroTitle}
                            >
                                Products for
                                <span className="animate-pulse">your next move.</span>
                            </motion.h1>
                            <motion.p variants={fadeUp} custom={2} className={styles.heroDescription}>
                                From the strategy that guides your growth to the tools
                                that sharpen your next decision. Discover four products
                                built to turn ambition into forward motion.
                            </motion.p>
                            <motion.div variants={fadeUp} custom={3} className={styles.heroActions}>
                                <a href="#platforms" className={styles.primaryLink}>
                                    Explore the products <span aria-hidden="true">&#8595;</span>
                                </a>
                                <Link href="/contact-us" className={styles.secondaryLink}>
                                    Find your starting point &#8599;
                                </Link>
                            </motion.div>
                        </AnimatedSection>
                        <div className={styles.heroVisual}>
                            <ProductSystemDiagram />
                        </div>
                    </div>

                    {/* # Each product name jumps to its own card below the fixed navbar. */}
                    <nav className={styles.productNav} aria-label="Browse products">
                        {productCatalog.map((product, index) => (
                            <a key={product.id} href={`#${product.id}`}>
                                <span>0{index + 1}</span>
                                {product.name}
                                <span aria-hidden="true">&#8600;</span>
                            </a>
                        ))}
                    </nav>
                </div>
            </section>

            <section id="platforms" className={styles.catalog} aria-labelledby="product-catalog-title">
                <div className={styles.catalogHeader}>
                    <div>
                        <span className={styles.eyebrow}>THE PRODUCT COLLECTION</span>
                        <h2 id="product-catalog-title">Different challenges. Purpose-built solutions.</h2>
                    </div>
                    <p>
                        Proven growth frameworks and focused software.
                        Choose what moves your business forward.
                    </p>
                </div>
                <div className={styles.productGrid}>
                    {productCatalog.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>
            </section>

            {/* # Replace passive comparison panels with an explicit, keyboard-accessible product chooser. */}
            <ProductFinder />

            <section className="py-20 px-6 relative z-10" >
                <AnimatedSection className="max-w-4xl mx-auto text-center">
                    <motion.div
                        variants={scaleIn}
                        className="relative bg-gradient-to-r from-[#4ec8ef]/20 via-[#308fef]/20 to-[#4460ef]/20 border border-[#308fef]/40 rounded-3xl p-12 overflow-hidden"
                    >
                        {/* Animated background shimmer */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#4ec8ef]/10 to-transparent animate-shimmer"></div>

                        <div className="relative z-10">
                            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-6">
                                Not sure where to start?
                            </motion.h2>
                            <motion.p variants={fadeUp} custom={1} className="text-xl text-gray-300 mb-8">
                                Tell us what you&apos;re working on and what&apos;s getting in the way. We&apos;ll help you choose the right product or growth framework.
                            </motion.p>
                            <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/contact-us" className="bg-[#4460ef] hover:bg-[#308fef] text-white px-8 py-4 rounded-lg text-lg font-semibold transition inline-flex items-center justify-center gap-2 group">
                                    Talk through your next move
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>

                            </motion.div>
                        </div>
                    </motion.div>
                </AnimatedSection>
            </section >

            <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>
        </div >
    );
}
