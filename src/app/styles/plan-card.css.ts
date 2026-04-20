import { css } from "../../../styled-system/css/css";

export const cardContainer = css({
    width: "100%",
    maxWidth: "384px",
    height: "100%",
    borderRadius: 18,
    padding: { base: "20px 14px", md: "24px 16px" },
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "16px",
    border: "4px solid #E6E6E6",
    lg: {
        border: "none",
    }
});

export const miniCardContainer = css({
    width: "100%",
    maxWidth: { base: "none", lg: "384px" },
    height: "fit-content",
    borderRadius: 18,
    padding: { base: "14px 12px", md: "16px 14px" },
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    border: "4px solid #E6E6E6",
});

export const topContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: { base: "18px", md: "25.5px" },
});

export const bottomContainer = css({
    display: "flex",
    gap: "24px",
    flexDirection: "column",
});

export const titleContainer = css({
    display: "flex",
    gap: "14px",
    alignItems: "center",
    minWidth: 0,
});

export const cardTitle = css({
    fontSize: { base: "24px", md: "28px", lg: "32px" },
    fontFamily: "var(--font-clash-display)",
    fontWeight: 700,
    lineHeight: { base: "30px", md: "36px", lg: "40px" },
});

export const subtile = css({
    fontSize: { base: "16px", md: "18px", lg: "22px" },
    fontWeight: 400,
    fontFamily: "JetBrains Mono, monospace",
});

export const advantageContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "15px",
});

export const advantageDiv = css({
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
    fontFamily: "JetBrains Mono, monospace",
    fontSize: { base: "15px", md: "16px", lg: "18px" },
    fontWeight: 400,
    lineHeight: "120%",
});

export const price = css({
    fontSize: { base: "24px", md: "28px", lg: "32px" },
    fontWeight: 700,
    fontFamily: "var(--font-clash-display)",
    lineHeight: { base: "30px", md: "36px", lg: "40px" },
}); 
