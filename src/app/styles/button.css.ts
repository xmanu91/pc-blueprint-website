import { css } from "../../../styled-system/css";

export const buttonStyle = css({
    width: "100%",
    height: "64px",
    fontSize: 18,
    fontFamily: "JetBrains Mono, monospace",
    borderRadius: 5,
    padding: "20px 25px",
    textAlign: "center",
    border: "none",
    _hover: {
        background: "#E0E0E0",
        cursor: "pointer",
    },
});