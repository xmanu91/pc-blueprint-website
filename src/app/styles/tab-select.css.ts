import { tabsAnatomy } from "@ark-ui/react/anatomy";
import { css, sva } from "../../../styled-system/css";

export const tabSelectStyles = sva({
    className: "tabselect",
    slots: tabsAnatomy.keys(),
    base: {
        list: {
            borderRadius: "5px",
            border: "2px solid #E4E4E4",
            padding: "4px",
            backgroundSize: "22px 22px",
            backgroundImage: "linear-gradient(to right, rgba(184, 184, 184, 0.05) 2px, transparent 2px), linear-gradient(to bottom, rgba(184, 184, 184, 0.05) 2px, transparent 2px)",
            backgroundPosition: "center start",
            width: "100%",
            display: "flex",
            flexDirection: { base: "column", md: "row" },
            flexWrap: { base: "nowrap", md: "wrap" },
            gap: "4px",
        },
        trigger: {
            padding: { base: "10px 14px", md: "10px 25px" },
            borderRadius: "3px",
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "14px",
            fontWeight: "300",
            color: "#130F26",
            backgroundColor: "transparent",
            border: "none",
            cursor: "pointer",
            width: { base: "100%", md: "auto" },
            flex: { base: "none", md: 1 },
            minWidth: 0,
         
            _selected: { 
                backgroundColor: "#130F26",
                color: "#fff",
            },
        },
    },
});

export const labelStyles = css({
    color: "#757575",
    fontFamily: "JetBrains Mono",
    fontSize: "12px",
    fontStyle: "normal",
    fontWeight: 400,
    lineHeight: "normal",
    background: "#FFFFFF",
    width: "fit-content",
    padding: "0px 3px",
}); 
