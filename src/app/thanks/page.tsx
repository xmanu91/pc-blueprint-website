import { Button } from "../components/Button";
import { Header } from "../components/Header";
import { description, section, title } from "../styles/thanks-page.css";

export default function ThanksPage() {
    return <>
        <Header/>
        <section className={section}>
            <h1 className={title}>Merci pour votre confiance !</h1>
            <p className={description}>Nous avons bien reçu votre demande de configuration PC. Nous allons l'examiner attentivement et vous contacter dans les plus brefs délais.</p>
            <Button href="/" style={{maxWidth: "300px"}}>
                Retour à l'accueil
            </Button>
        </section>
    </>
}
