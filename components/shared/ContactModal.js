"use client";

import { useEffect, useId, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ContactForm from "./ContactForm";

// # Native modal behavior traps focus and makes the page inert, including during the exit transition.
export default function ContactModal({ onClose }) {
    const dialogRef = useRef(null);
    const titleId = useId();
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const dialog = dialogRef.current;
        const trigger = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        const previousPadding = document.body.style.paddingRight;
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

        // # Compensate for the scrollbar to avoid a sideways jump when opening the form.
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbarWidth}px`;
        }
        document.body.style.overflow = "hidden";
        dialog.showModal();

        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
            document.body.style.paddingRight = previousPadding;
            if (trigger instanceof HTMLElement && trigger.isConnected) {
                trigger.focus({ preventScroll: true });
            }
        };
    }, []);

    // # Fade and gently lift the panel with a non-bouncy easing; reduce motion to a brief fade when requested.
    const transition = { duration: reduceMotion ? 0.12 : 0.45, ease: [0.22, 1, 0.36, 1] };

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-transparent"
        >
            <motion.div
                className="fixed inset-0 grid place-items-center p-3 sm:p-6 poppins-regular"
                initial="hidden"
                animate="visible"
                exit="hidden"
            >
                <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                    transition={transition}
                    onClick={onClose}
                />
                <motion.div
                    className="relative w-full max-w-xl rounded-2xl bg-[#080c14] shadow-[0_24px_100px_rgba(0,0,0,0.6)]"
                    variants={{
                        hidden: { opacity: 0, y: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : 0.975 },
                        visible: { opacity: 1, y: 0, scale: 1 },
                    }}
                    transition={transition}
                >
                    <h2 id={titleId} className="sr-only">Start Your Project</h2>
                    <button
                        type="button"
                        aria-label="Close contact form"
                        onClick={onClose}
                        className="absolute right-2 top-2 z-20 flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400"
                    >
                        <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" d="m6 6 12 12M6 18 18 6" />
                        </svg>
                    </button>
                    {/* # Reuse the contact page form and API behavior inside a viewport-sized scroll area. */}
                    <div className="max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain rounded-2xl sm:max-h-[calc(100dvh-3rem)]">
                        <ContactForm
                            title="Send Us a Message"
                            subtitle="Fill out the form below and we'll get back to you as soon as possible."
                            showBudget={false}
                            showService={true}
                            buttonText="Send Message"
                        />
                    </div>
                </motion.div>
            </motion.div>
        </dialog>
    );
}
