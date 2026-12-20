import { css } from "../../../styled-system/css/css";

export const cardContainer = css({
    backgroundColor: "white",
    width: "348px",
    height: "384px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    filter: "saturate(0)",
    transition: "0.1s ease-in-out",
    _hover: {
        filter: "saturate(1)",
        cursor: "pointer",
    },
    vsm: { width: "384px" }
});

export const cardContent = css({
    position: "absolute",
    inset: 0,
    border: "4px solid #E6E6E6",
    borderRadius: "12px",
    backgroundImage: "linear-gradient(to right, #E6E6E6 1px, transparent 1px), linear-gradient(to bottom, #E6E6E6 1px, transparent 1px)",
    backgroundSize: "20px 20px",
    backgroundPosition: "center center",
    padding: "24px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
});

export const numberStyle = css({
    display: "block",
    position: "absolute",
    bottom: 16,
    right: 16,
    fontSize: 11,
    fontFamily: "JetBrains Mono, monospace",
    fontWeight: 300,
    color: "#7F7D7D",
});

