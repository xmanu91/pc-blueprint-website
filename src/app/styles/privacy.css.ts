import { css } from "../../../styled-system/css";

export const mainStyles = css({
    maxWidth: "1080px",
    margin: "0 auto",
    padding: "10rem 10rem",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: { base: "2rem", md: "3rem" },
});

export const title = css({
    color: "#000",
    fontFamily: "var(--font-clash-display)",
    fontSize: { base: "32px", md: "40px", lg: "48px" },
    fontWeight: "657",
    textTransform: "uppercase",
    lineHeight: { base: "1.05", md: "1.05" },
});

export const hero = css({
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    width: "100%",
    maxWidth: "760px",
    boxSizing: "border-box",
});

export const effectiveDate = css({
    fontFamily: "JetBrains Mono",
    fontSize: { base: "13px", md: "14px" },
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "#666",
});

export const introCard = css({
    width: "100%",
    maxWidth: "760px",
    padding: 0,
    boxSizing: "border-box",
});

export const introText = css({
    fontFamily: "JetBrains Mono",
    fontSize: { base: "15px", md: "17px" },
    lineHeight: 1.8,
    color: "#1E1E1E",
});

export const sections = css({
    display: "flex",
    flexDirection: "column",
    width: "100%",
    maxWidth: "760px",
    boxSizing: "border-box",
    gap: { base: "2rem", md: "2.5rem" },
});

export const sectionCard = css({
    padding: 0,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: "0.875rem",
});

export const sectionTitle = css({
    fontFamily: "var(--font-clash-display)",
    fontSize: { base: "22px", md: "26px" },
    fontWeight: 600,
    lineHeight: 1.1,
    textTransform: "uppercase",
    color: "#111",
});

export const bodyText = css({
    fontFamily: "JetBrains Mono",
    fontSize: { base: "14px", md: "15px" },
    lineHeight: 1.85,
    color: "#222",
});

export const list = css({
    paddingLeft: "1.25rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    fontFamily: "JetBrains Mono",
    fontSize: { base: "14px", md: "15px" },
    lineHeight: 1.7,
    color: "#222",
});
