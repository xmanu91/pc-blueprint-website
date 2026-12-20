import { css } from "../../../styled-system/css";

export const portfolioContainer = css({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "90vh",
    padding: "60px 20px 0 0",
    gap: "60px",
});

export const imageBackground = css({
    display: "flex",
    justifyContent: "center",
    width: "fit-content",
    padding: "60px 100px",
    backgroundSize: {base: "2vw 2vw", sm:"2vw 2vw"},
    backgroundImage: "linear-gradient(to right, #E6E6E6 1px, transparent 1px), linear-gradient(to bottom, #E6E6E6 1px, transparent 1px)",
    backgroundPosition: "center center",
    borderRadius: "5px",
    border: "1px solid #E4E4E0",
    '2xl': {
        backgroundSize: "1.9vw 1.9vw",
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
    fontSize: "60px",
    fontWeight: "600",
    fontFamily: "var(--font-clash-display)",
    color: "#333",
    marginBottom: "5px",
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
});

export const projectDescription = css({
    width: "600px",
    fontSize: "16px",
    fontFamily: "JetBrains Mono",
});

export const configContainer = css({
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    padding: "0 100px 130px 130px",
    gap: "60px",
});

export const configTitle = css({
    fontSize: "30px",
    fontWeight: "600",
    fontFamily: "var(--font-clash-display)",
    color: "#333",
    marginBottom: "5px",
});

export const configDescription = css({
    width: "600px",
    fontSize: "16px",
    fontFamily: "JetBrains Mono",
    backgroundColor: "#130F26",
    padding: "22px 24px"
});

export const stepsContainer = css({
    display: "flex",
    flexDirection: "column",
    gap: "24px",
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
    paddingRight: "30px",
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
    padding: "10px 0",
    borderTop: "1px solid #DEDED8",
});

export const configLineTitle = css({
    fontSize: "13px",
    fontFamily: "JetBrains Mono",
    color: "#C6C6C6",
    width: "186px",
});

export const configLineValue = css({
    fontSize: "14px",
    fontFamily: "JetBrains Mono",
    color: "#FFFFFF",
    width: "394px",
});
