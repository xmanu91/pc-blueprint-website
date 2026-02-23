import { css } from "../../../styled-system/css";

export const footer = css({
    display: "flex",
    justifyContent: "center",
    width: "100%",
    backgroundColor: "#1E1E1E",
});

export const footerContainer = css({
    height: "406px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "64px 60px",
    color: "#FFFAFA",
    md: {
        padding: "64px 122px",
    },
    xl: {
       width: "1980px",
    }
});

export const contactContainer = css({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "16px"
    
});

export const contactTitle = css({
    fontSize: {base: "36px", md: "32px"},
    fontWeight: "bold",
    fontFamily: "var(--font-clash-display)"
});

export const linkContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "12px"
});

export const linkStyle = css({
    display: "flex",
    alignItems: "center",
    gap: "5px",
    color: "#FFFAFA",
    textDecoration: "none",
    fontSize: "20px",
    fontWeight: "400",
    fontFamily: "JetBrains Mono, monospace",
});

export const legalContainer = css({
    display: "flex",
    gap: "14px",
    alignItems: "center",
    color: "#FFFAFA",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "400",
    fontFamily: "JetBrains Mono, monospace",

    md: {
        fontSize: "20px",
    }
});