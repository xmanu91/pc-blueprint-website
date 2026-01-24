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
});