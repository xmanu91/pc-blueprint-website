"use client";

import { cardContent, numberStyle } from "../styles/pc-card.css";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef } from "react";

export interface PCCardProps extends React.HTMLAttributes<HTMLDivElement> {
    image: string,
    imageAlt: string,
    number: number,
    slug: string,
}

export const PCCard = ({image, imageAlt, number, slug, ...props }: PCCardProps) => {
    const router = useRouter();
    const isNavigating = useRef(false);
    const href = `/portfolio/${slug}`;
    const transitionHref = `${href}?transition=1`;

    const navigateToPortfolio = (animate = false) => {
        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        router.push(animate ? transitionHref : href, { scroll: false, transitionTypes: ["nav-forward"] });
        requestAnimationFrame(() => {
            root.style.scrollBehavior = previousScrollBehavior;
        });
    };

    const handleClick = async (event: React.MouseEvent<HTMLAnchorElement>) => {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();
        if (isNavigating.current) return;
        isNavigating.current = true;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            navigateToPortfolio();
            return;
        }

        const card = event.currentTarget.querySelector<HTMLElement>("[data-card-root]");
        const cardContentElement = card?.querySelector<HTMLElement>("[data-card-content]");

        if (!card || !cardContentElement) {
            navigateToPortfolio();
            return;
        }

        const bounds = card.getBoundingClientRect();
        const overlay = document.createElement("div");
        overlay.id = "portfolio-transition-overlay";
        Object.assign(overlay.style, {
            position: "fixed",
            left: `${bounds.left}px`,
            top: `${bounds.top}px`,
            width: `${bounds.width}px`,
            height: `${bounds.height}px`,
            borderRadius: "12px",
            border: "4px solid #E6E6E6",
            boxSizing: "border-box",
            background: "white",
            zIndex: "2147483647",
            pointerEvents: "none",
        });
        document.body.appendChild(overlay);

        const expand = overlay.animate(
            [
                {
                    left: `${bounds.left}px`,
                    top: `${bounds.top}px`,
                    width: `${bounds.width}px`,
                    height: `${bounds.height}px`,
                    borderWidth: "4px",
                    borderRadius: "12px",
                    opacity: 0,
                },
                {
                    left: "0px",
                    top: "0px",
                    width: `${window.innerWidth}px`,
                    height: `${window.innerHeight}px`,
                    borderWidth: "0px",
                    borderRadius: "0px",
                    opacity: 1,
                },
            ],
            {
                duration: 500,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "forwards",
            },
        );
        cardContentElement.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 140,
            easing: "ease-out",
            fill: "forwards",
        });

        await expand.finished;
        navigateToPortfolio(true);
    };

    return (
        <Link
            href={href}
            prefetch={true}
            onMouseEnter={() => router.prefetch(transitionHref, { kind: "full" })}
            onFocus={() => router.prefetch(transitionHref, { kind: "full" })}
            onClick={handleClick}
            style={{textDecoration: "none"}}
        >
            <div {...props} data-card-root>
                <div className={cardContent} data-card-content>
                    <Image src={image} alt={imageAlt} width="205" height="221" />
                    <span className={numberStyle} style={{bottom: 7, right: 12}}>{number}</span>
                </div>
            </div>
        </Link>
    )
};
