import { css } from "../../../styled-system/css";

export const section = css({
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
});

export const title = css({
    fontSize: "44px",
    fontWeight: "bold",
    marginBottom: "4",
    fontFamily: "var(--font-clash-display)"
});

export const description = css({
    fontSize: "lg",
    marginBottom: "6",
    textAlign: "center",
    maxWidth: "600px",
    fontFamily: "JetBrains Mono, monospace",
});