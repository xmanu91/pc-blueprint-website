import { css } from "../../../styled-system/css";

export const portfolioContainer = css({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    boxSizing: "border-box",
    minHeight: "90vh",
    padding: "110px 20px 48px",
    gap: "32px",
    lg: {
        flexDirection: "row",
        minHeight: "90vh",
        padding: "120px 20px 0",
        gap: "32px",
    },
    xl: {
        gap: "60px",
    },
});

export const imageBackground = css({
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "min(100%, 390px)",
    boxSizing: "border-box",
    padding: "32px 24px",
    backgroundSize: {base: "18px 18px", lg: "2.2vw 2.2vw"},
    backgroundImage: "linear-gradient(to right, #E6E6E6 1px, transparent 1px), linear-gradient(to bottom, #E6E6E6 1px, transparent 1px)",
    backgroundPosition: "center center",
    borderRadius: "5px",
    border: "1px solid #E4E4E0",
    "& img": {
        display: "block",
        width: "100%",
        height: "auto",
    },
    lg: {
        width: "420px",
        padding: "44px 40px",
    },
    xl: {
        width: "520px",
        padding: "60px 80px",
    },
    '2xl': {
        width: "600px",
        padding: "60px 100px",
        backgroundSize: "2.1vw 2.1vw",
    }
});

export const portfolioReveal = css({
    animation: "portfolio-detail-reveal 300ms cubic-bezier(0.22, 1, 0.36, 1) both",
});

export const portfolioElementEnter = css({
    animationName: "portfolio-detail-element-in",
    animationDuration: "450ms",
    animationTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
    animationFillMode: "both",
});

export const portfolioElementEnterDelay1 = css({
    animationDelay: "60ms",
});

export const portfolioElementEnterDelay2 = css({
    animationDelay: "120ms",
});

export const portfolioElementEnterDelay3 = css({
    animationDelay: "180ms",
});

export const portfolioElementEnterDelay4 = css({
    animationDelay: "240ms",
});

export const portfolioElementEnterDelay5 = css({
    animationDelay: "300ms",
});

export const portfolioElementEnterDelay6 = css({
    animationDelay: "360ms",
});

export const projectTitle = css({
    fontSize: "clamp(36px, 7vw, 60px)",
    fontWeight: "600",
    fontFamily: "var(--font-clash-display)",
    color: "#333",
    marginBottom: "5px",
    textAlign: "left",
});

export const projectInfo = css({
    width: "min(100%, 600px)",
    lg: {
        width: "min(100%, 500px)",
    },
    xl: {
        width: "min(100%, 600px)",
    },
});

export const projectSubtitle = css({
    fontSize: "24px",
    fontWeight: "600",
    fontFamily: "var(--font-clash-display)",
    color: "#333",
    marginBottom: "10px",
});

export const formulaTag = css({
    padding: "10px 15px",
    width: "fit-content",
    borderRadius: "10px",
    backgroundColor: "#F3F3F3",
    fontSize: "14px",
    fontFamily: "JetBrains Mono",
    marginBottom: "30px",
    marginInline: 0,
});

export const projectDescription = css({
    width: "min(100%, 600px)",
    fontSize: "16px",
    fontFamily: "JetBrains Mono",
    textAlign: "left",
});

export const configContainer = css({
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    boxSizing: "border-box",
    padding: "0 20px 72px",
    gap: "40px",
    lg: {
        flexDirection: "row",
        alignItems: "center",
        padding: "0 24px 96px",
        gap: "32px",
    },
    '2xl': {
        padding: "0 100px 130px 130px",
        gap: "60px",
    },
});

export const configTitle = css({
    fontSize: "30px",
    fontWeight: "600",
    fontFamily: "var(--font-clash-display)",
    color: "#333",
    marginBottom: "5px",
});

export const configDescription = css({
    width: "min(100%, 600px)",
    boxSizing: "border-box",
    fontSize: "16px",
    fontFamily: "JetBrains Mono",
    backgroundColor: "#130F26",
    padding: { base: "20px 18px", md: "22px 24px" },
});

export const stepsContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    width: "min(100%, 600px)",
})

export const stepBox = css({
    display: "flex",
    borderRadius: "10px",
});

export const stepCount = css({
    fontSize: "14px",
    fontWeight: "600",
    fontFamily: "JetBrains Mono",
    color: "#73736C",
    paddingRight: { base: "16px", md: "30px" },
    marginTop: "5px",
});

export const stepTitle = css({
    fontSize: "21px",
    fontWeight: "600",
    fontFamily: "var(--font-clash-display)",
    color: "#333",
});

export const stepDescription = css({
    fontSize: "16px",
    fontFamily: "JetBrains Mono",
    color: "#4D4D49",
    marginTop: "9px",
});

export const configDescriptionTitle = css({
    fontSize: "30px",
    fontWeight: "600",
    fontFamily: "var(--font-clash-display)",
    color: "#FFFFFF",
    marginBottom: "5px",
});


export const configLine = css({
    display: "flex",
    flexDirection: { base: "column", sm: "row" },
    gap: { base: "4px", sm: "16px" },
    padding: "10px 0",
    borderTop: "1px solid #DEDED8",
});

export const configLineTitle = css({
    fontSize: "13px",
    fontFamily: "JetBrains Mono",
    color: "#C6C6C6",
    width: { base: "100%", sm: "32%" },
    flexShrink: 0,
});

export const configLineValue = css({
    fontSize: "14px",
    fontFamily: "JetBrains Mono",
    color: "#FFFFFF",
    width: { base: "100%", sm: "66%" },
    flex: { sm: "1" },
    overflowWrap: "anywhere",
});
