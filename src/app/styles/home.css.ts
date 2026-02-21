import { css } from "../../../styled-system/css";

export const topSection = css({
   backgroundSize: "4vw 4vw",
   backgroundImage: "linear-gradient(to right, #E6E6E6 2px, transparent 2px), linear-gradient(to bottom, #E6E6E6 2px, transparent 2px)",
   backgroundPosition: "center center",
   display: "flex",
   justifyContent: "center",
   height: "100vh",
   overflow: "hidden",
   position: "relative",
});

export const homeTitle = css({
    fontSize: "118px",
    fontFamily: "var(--font-clash-display)",
    textAlign: "center",
    fontWeight: 657,
    marginTop: "112px",
    textTransform: "uppercase",
});

export const pcImageStyle = css({
    position: "absolute",
});

export const portfolioSection = css({
    padding: "100px 0",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    gap: "64px",
});

export const sectionTitleContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: 23,
    alignItems: "center",
});

export const sectionTitle = css({
    fontSize: 40,
    fontFamily: "var(--font-clash-display)",
    textAlign: "center",
    fontWeight: 600,
    textTransform: "uppercase",
});

export const sectionSubtitle = css({
    fontSize: 24,
    fontFamily: "var(--font-clash-display)",
    textAlign: "center",
    fontWeight: 500,
    color: "#1E1E1E",
});

export const cardCarousel = css({
    display: "flex",
    paddingX: "78px",
    justifyContent: "space-between",
    paddingBottom: "16px"
});

export const planSection = css({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingBottom: "72px",
});

export const planCardContainer = css({
    display: "flex",
    gap: "32px",
    justifyContent: "center",
    backgroundSize: "1.9vw 1.9vw",
    backgroundImage: "linear-gradient(to right, #F3F3F3 2px, transparent 2px), linear-gradient(to bottom, #F3F3F3 2px, transparent 2px)",
    backgroundPosition: "center center",
    width: "fit-content",
    height: "652px",
    borderRadius: 10,
    border: "4px solid #E6E6E6",
    padding: "0px 13px",
    marginTop: "100px",
})