import { css } from "../../../styled-system/css";

export const footerContainer = css({
    height: "406px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "64px 122px",
    backgroundColor: "#1E1E1E",
    color: "#FFFAFA"
});

export const contactContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "16px"
});

export const contactTitle = css({
    fontSize: "40px",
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
    fontSize: "20px",
    fontWeight: "400",
    fontFamily: "JetBrains Mono, monospace",
});