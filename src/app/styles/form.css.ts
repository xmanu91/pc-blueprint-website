import { css } from "../../../styled-system/css";

export const globlaContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: { base: "48px", md: "72px", lg: "92px" },
});

export const topContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: { base: "20px", md: "32px" },
    maxWidth: "904px",
});

export const title = css({
    color: "#000",
    fontFamily: "var(--font-clash-display)",
    fontSize: { base: "32px", md: "40px", lg: "48px" },
    fontWeight: "657",
    textTransform: "uppercase",
    lineHeight: { base: "1.05", md: "1.05" },
});

export const subtitle = css({
    fontFamily: "JetBrains Mono",
    fontSize: { base: "16px", md: "20px", lg: "24px" },
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: { base: "1.5", md: "normal" },
});

export const formContainer = css({
    display: "flex",
    flexDirection: { base: "column", lg: "row" },
    justifyContent: "space-between",
    alignItems: { base: "stretch", lg: "flex-start" },
    gap: { base: "24px", md: "32px" },
});

export const formTitle = css({
    fontFamily: "JetBrains Mono",
    fontSize: { base: "24px", md: "28px", lg: "32px" },
    fontStyle: "normal",
    fontWeight: 700,
    lineHeight: "normal",
});

export const inputContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    width: "100%",
    maxWidth: "568px",
});

export const formulaTitle = css({
    fontFamily: "JetBrains Mono",
    fontSize: { base: "18px", md: "20px", lg: "24px" },
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "normal",
});

export const formulaContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    width: "100%",
    maxWidth: { base: "100%", lg: "384px" },
    order: { base: 1, lg: 2 },
});
