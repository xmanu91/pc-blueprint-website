import Image from "next/image";
import { css } from "../../../styled-system/css";

type LogoProps = {
    color?: "dark" | "light";
    mobileWidth?: string;
    mobileHeight?: string;
    width?: string;
    height?: string;
};

export const Logo = ({
    color,
    mobileWidth = "46px",
    mobileHeight = "44px",
    width = "68px",
    height = "64px",
}: LogoProps) => {
    return (
        <Image
            src={`/logo${color ? `-${color}` : ""}.svg`}
            width={68}
            height={64}
            alt="Logo de PC bluprints"
            className={css({
                width: { base: mobileWidth, md: width },
                height: { base: mobileHeight, md: height },
            })}
        />
    );
};
