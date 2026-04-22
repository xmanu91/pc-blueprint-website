import Link from "next/link"
import { container, header, linksContainer, linkStyle } from "../styles/header.css"
import { Logo } from "./Logo"

export const Header = () => {
    return <header className={header}>
        <div className={container}>
            <Link href={"/"}>
                <Logo/>
            </Link>
            <div className={linksContainer}>
                <Link href={"/#portfolio"} className={linkStyle}>PortFolio</Link>
                <Link href={"/#le-labo"} className={linkStyle}>Le Labo</Link>
            </div>
        </div>
    </header>
}