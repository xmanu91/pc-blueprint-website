import Image from 'next/image';
import Link from 'next/link';
import { contactContainer, contactTitle, footer, footerContainer, legalContainer, linkContainer, linkStyle } from '../styles/footer.css';

export const Footer = () => {
    return <footer className={footer}>
        <div className={footerContainer}>
            <div className={contactContainer}>
                <h1 className={contactTitle}>Contact</h1>
                <div className={linkContainer}>
                    <div className={linkStyle}>
                        <Image src="/icons/email.svg" alt="Email icon" width={16} height={16} />
                        <Link href="mailto:contact@pcblueprint.fr">Email</Link>
                    </div>
                    <div className={linkStyle}>
                        <Image src="/icons/instagram.svg" alt="Instagram icon" width={16} height={16} />
                        <Link href="https://instagram.com/" target="_blank">Instagram</Link>
                    </div>
                </div>
            </div>
            <div className={legalContainer}>
                <p>©PC BLUEPRINT</p>
                |
                <Link href="/terms-of-service">Support</Link>
                |
                <Link href="/privacy-policy">Politique de confidentialité</Link>
            </div>
        </div>
    </footer>
};