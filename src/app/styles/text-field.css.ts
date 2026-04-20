import { fieldAnatomy } from "@ark-ui/react/anatomy";
import { sva } from "../../../styled-system/css";

export const textFieldStyles = sva({
    className: "textfield",
    slots: fieldAnatomy.keys(),
    base: {
        root: {
            display: "flex",
            flexDirection: "column",
        },
        input: {
            borderRadius: "5px",
            border: "2px solid #E4E4E4",
            padding: "10px 12px",
            backgroundSize: "22px 22px",
            backgroundImage: "linear-gradient(to right, rgba(184, 184, 184, 0.05) 2px, transparent 2px), linear-gradient(to bottom, rgba(184, 184, 184, 0.05) 2px, transparent 2px)",
            backgroundPosition: "center start",
            "&::placeholder": {
                color: "#C6C6C6",
                fontFamily: "JetBrains Mono",
                fontSize: "16px",
                fontStyle: "italic",
                fontWeight: 300,
                lineHeight: "24px", 
                letterSpacing: "-0.16px"
            }
        },
        label: {
            color: "#757575",
            fontFamily: "JetBrains Mono",
            fontSize: "12px",
            fontStyle: "normal",
            fontWeight: 400,
            lineHeight: "normal",
            background: "#FFFFFF",
            transform: "translateY(10px) translateX(16px)",
            width: "fit-content",
            padding: "0px 3px",
        },
        errorText: {
            color: "#FF4D4F",
            fontFamily: "JetBrains Mono",
            fontSize: "12px",
            fontStyle: "normal",
            fontWeight: 400,
            lineHeight: "normal",
            marginTop: "5px"
        }
    },
});