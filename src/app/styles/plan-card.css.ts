import { css } from "../../../styled-system/css/css";

export const cardContainer = css({
    width: "384px",
    height: "100%",
    borderRadius: 18,
    padding: "24px 16px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "16px",
    border: "4px solid #E6E6E6",
    lg: {
        border: "none",
    }
});

export const topContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "25.5px",
});

export const bottomContainer = css({
    display: "flex",
    gap: "24px",
    flexDirection: "column"
});

export const titleContainer = css({
    display: "flex",
    gap: "14px",
    alignItems: "center",
});

export const cardTitle = css({
    fontSize: 32,
    fontFamily: "var(--font-clash-display)",
    fontWeight: 700,
    lineHeight: "40px",
});

export const subtile = css({
    fontSize: 22,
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
    alignItems: "center",
    fontFamily: "JetBrains Mono, monospace",
    fontSize: "18px",
    fontWeight: 400,
    lineHeight: "120%"
});

export const price = css({
    fontSize: 32,
    fontWeight: 700,
    fontFamily: "var(--font-clash-display)",
    lineHeight: "40px",
});