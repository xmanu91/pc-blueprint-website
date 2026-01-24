import Link from "next/link"
import { header, linksContainer, linkStyle } from "../styles/header.css"
import { Logo } from "./Logo"

export const Header = () => {
    return <header className={header}>
        <Logo/>
        <div className={linksContainer}>
            <Link href={""} className={linkStyle}>Portflio</Link>
            <Link href={""} className={linkStyle}>Le Labo</Link>
        </div>
    </header>
}