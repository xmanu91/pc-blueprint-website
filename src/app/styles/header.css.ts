import { css } from "../../../styled-system/css";

export const header = css({
    position: "absolute",
    display: "flex",
    zIndex: 10,
    width: "100%",
    '2xl': {
        justifyContent: "center",
    },
})

export const container = css({
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    px: {base: "20px",md: "62px"},
    py: {base: "27px", md: "38px"},
    zIndex: 10,
    '2xl': {
        width: "1980px",
    }
}) 

export const linksContainer = css({
    display: "flex",
    height: "min",
    gap: {base: "16px", md: "52px"}
})

export const linkStyle = css({
    fontSize: {base: "20px", md: "24px"},
    fontFamily: "JetBrains Mono, monospace",
    _hover: {
        cursor: "pointer",
        _after: {
            width: "100%",
        }
    },
    _after: {
        content: '""',
        display: "block",
        height: "2px",
        width: "0%",
        backgroundColor: "black",
        transition: "width 0.25s ease-in-out",
    },

})