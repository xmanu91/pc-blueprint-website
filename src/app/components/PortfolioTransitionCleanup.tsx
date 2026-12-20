"use client";

import { useLayoutEffect } from "react";

export const PortfolioTransitionCleanup = () => {
    useLayoutEffect(() => {
        const overlay = document.getElementById("portfolio-transition-overlay");
        if (!overlay) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            overlay.remove();
            return;
        }

        const fadeOut = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 300,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            fill: "forwards",
        });
        fadeOut.finished.then(() => overlay.remove(), () => overlay.remove());
    }, []);

    return null;
};
