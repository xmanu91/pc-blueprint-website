import Image from "next/image"
import { css } from "../../../styled-system/css"

export const Logo = () => {
    return <Image src="/logo.svg" width="68" height="64" alt="Logo de PC bluprints" className={css({
        width: {base: "46px", md: "68px"},
        height: {base: "44px", md: "64px"},
    })}/>
}