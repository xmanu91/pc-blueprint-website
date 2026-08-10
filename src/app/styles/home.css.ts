import { css } from "../../../styled-system/css";

export const topSection = css({
    display: "flex",
    justifyContent: "center",
    backgroundSize: {base: "6vw 6vw", sm:"4vw 4vw"},
    backgroundImage: "linear-gradient(to right, #E6E6E6 2px, transparent 2px), linear-gradient(to bottom, #E6E6E6 2px, transparent 2px)",
    backgroundPosition: "center center",
    '2xl': {
        backgroundSize: "1.9vw 1.9vw",
    }
});

export const topContainer = css({
   display: "flex",
   justifyContent: "center",
   height: { base: "60vh", md: "100vh", '2xl': "90vh" },
   overflow: "hidden",
   position: "relative",
   maxWidth: "1980px",
   '2xl': {
        width: "1920px"
   }
});

export const homeTitle = css({
    fontSize: {base: "55px", sm: "64px", md: "118px", '2xl': "138px"},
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
    height: {base: "100vh", xl: "fit-content"},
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
    fontSize: {base: "32px", md: "40px"},
    maxWidth: {base: "65%", md: "fit-content"},
    fontFamily: "var(--font-clash-display)",
    textAlign: "center",
    fontWeight: 600,
    textTransform: "uppercase",
});

export const sectionSubtitle = css({
    fontSize: {base: "20px", md: "24px"},
    fontFamily: "var(--font-clash-display)",
    textAlign: "center",
    fontWeight: 500,
    color: "#1E1E1E",
});

export const cardCarousel = css({
    display: "flex",
    gap: "50px",
    width: "100%",
    justifyContent: "center",
    paddingBottom: "16px",
    overflow: "hidden"
});

export const planSection = css({
    vsm: {
        paddingTop: "0px",
    },
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingBottom: "72px",
    paddingTop: "250px",
});

export const planCardContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "32px",
    justifyContent: "center",
    width: "fit-content",
    borderRadius: 10,
    marginTop: "50px",
    padding: "0px 10px",
    vsm: {
        padding: "0px 0px",
    },
    lg: {
        marginTop: "100px",
        height: "652px",
        flexDirection: "row",
        padding: "0px 13px",
        border: "4px solid #E6E6E6",
        backgroundSize: "1.9vw 1.9vw",
        backgroundPosition: "center center",
        backgroundImage: "linear-gradient(to right, #F3F3F3 2px, transparent 2px), linear-gradient(to bottom, #F3F3F3 2px, transparent 2px)",
    }
})