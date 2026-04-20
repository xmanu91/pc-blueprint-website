import Link from "next/link";
import { css } from "../../../styled-system/css";
import { buttonStyle } from "../styles/button.css";

type ButtonBaseProps = {
    color?: "dark" | "light";
    children: React.ReactNode;
    className?: string;
};

type ButtonLinkProps = ButtonBaseProps & Omit<React.ComponentProps<typeof Link>, "className"> & {
    href: React.ComponentProps<typeof Link>["href"];
};

type ButtonActionProps = ButtonBaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
};

export type ButtonProps = ButtonLinkProps | ButtonActionProps;

const getButtonClassName = (color?: "dark" | "light", className?: string) =>
    buttonStyle +
    " " +
    css({
        color: color === "dark" ? "#130F26" : "#FEFEFE",
        background: color === "dark" ? "#FEFEFE" : "#130F26",
    }) +
    (className ? ` ${className}` : "");

export const Button = (props: ButtonProps) => {
    const { color, children, className } = props;
    const buttonClassName = getButtonClassName(color, className);

    if ("href" in props && props.href !== undefined) {
        const { href, ...linkProps } = props;

        return (
            <Link href={href} className={buttonClassName} {...linkProps}>
                {children}
            </Link>
        );
    }

    const { type = "button", ...buttonProps } = props;

    return (
        <button className={buttonClassName} type={type} {...buttonProps}>
            {children}
        </button>
    );
};
