import { css } from "../../../styled-system/css";

export const container = css({
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
})

export const topContainer = css({
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#130F26",
    color: "#FFFFFF",
    padding: "37px 30px",
    alignItems: "flex-start",
    gap: "32px",
})

export const title = css({
    fontSize: "48px",
    fontWeight: "bold",
    lineHeight: "120%",
    fontFamily: "var(--font-clash-display)"
})

export const subtitle = css({
    color: "#E6E6E6",
    fontFamily: "JetBrains Mono",
    fontSize: "20px",
    fontStyle: "normal",
    fontWeight: 657,
    lineHeight: "normal",
})

export const informationsContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "60px",
    padding: "39px 30px",
})

export const formulaContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    width: "100%",
    maxWidth: { base: "100%", lg: "384px" },
});

export const informationsTitle = css({
    fontFamily: "JetBrains Mono",
    fontSize: { base: "18px", md: "20px", lg: "24px" },
    fontStyle: "normal",
    fontWeight: 500,
    lineHeight: "normal",
});