import { css } from "../../../styled-system/css"
import { buttonStyle } from "../styles/button.css"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    color?: 'dark' | 'light'
}
export const Button = (props: ButtonProps) => {
    return <button className={buttonStyle + " " + css({color: props.color === 'dark' ? "#130F26" : "#FEFEFE",
        background: props.color === 'dark' ? "#FEFEFE" : "#130F26"})}
    >{props.children}</button>
}