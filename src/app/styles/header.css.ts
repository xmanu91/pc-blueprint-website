import { css } from "../../../styled-system/css";

export const header = css({
    display: "flex",
    position: "absolute",
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    px: "62px",
    py: "38px",
    zIndex: 10,
}) 

export const linksContainer = css({
    display: "flex",
    height: "min",
    gap: "52px"
})

export const linkStyle = css({
    fontSize: "24px",
    fontFamily: "body",
    _hover: {
        cursor: "pointer",
        textDecoration: "underline",
    }
})