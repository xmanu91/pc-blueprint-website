import { Header } from "../components/Header";
import {
  bodyText,
  effectiveDate,
  hero,
  introCard,
  introText,
  list,
  mainStyles,
  sectionCard,
  sectionTitle,
  sections,
  title,
} from "../styles/privacy.css";

export const metadata = {
  title: "Politique de confidentialité — PC Blueprint",
};

export default function PrivacyPage() {
  return <>
    <Header/>
    <main className={mainStyles}>
      <section className={hero}>
        <p className={effectiveDate}>Date d&apos;entrée en vigueur : 22 avril 2026</p>
        <h1 className={title}>Politique de confidentialité</h1>
      </section>

      <section className={introCard}>
        <p className={introText}>
          Cette politique explique comment PC Blueprint collecte, utilise, partage
          et protège les données personnelles des visiteurs. Elle s&apos;applique au
          site et aux services associés, en particulier au formulaire de demande
          de configuration.
        </p>
      </section>

      <section className={sections}>
        <section className={sectionCard}>
          <h2 className={sectionTitle}>Données collectées</h2>
          <ul className={list}>
            <li><strong>Données fournies directement :</strong> nom, prénom, adresse e-mail, téléphone le cas échéant, ainsi que les informations que vous renseignez dans le formulaire.</li>
            <li><strong>Données techniques minimales :</strong> certaines informations peuvent être traitées temporairement par l&apos;hébergeur ou le serveur pour assurer le bon fonctionnement et la sécurité du site.</li>
          </ul>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Finalités du traitement</h2>
          <ul className={list}>
            <li>Fournir et gérer les services demandés, notamment les réponses aux formulaires.</li>
            <li>Communiquer avec vous à propos de votre demande.</li>
            <li>Assurer la sécurité et la conformité légale.</li>
          </ul>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Base légale</h2>
          <p className={bodyText}>
            Les traitements s&apos;appuient principalement sur votre demande
            volontaire via le formulaire, sur l&apos;exécution de mesures
            précontractuelles lorsque vous sollicitez un devis ou une prise de
            contact, et sur l&apos;intérêt légitime pour la sécurité et le bon
            fonctionnement du site.
          </p>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Cookies et traceurs</h2>
          <p className={bodyText}>
            À ce jour, le site n&apos;utilise pas de cookies de mesure d&apos;audience, de
            marketing ou de personnalisation. Aucun bandeau de consentement aux
            cookies n&apos;est donc utilisé pour ces finalités. Si cela devait
            changer, cette politique serait mise à jour en conséquence.
          </p>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Partage avec des tiers</h2>
          <p className={bodyText}>
            Les données peuvent être traitées par des prestataires techniques
            strictement nécessaires au fonctionnement du service, notamment
            l&apos;hébergement du site et le service d&apos;envoi d&apos;e-mails utilisé pour
            transmettre les demandes. Des divulgations peuvent également avoir
            lieu si la loi l&apos;impose.
          </p>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Durée de conservation</h2>
          <p className={bodyText}>
            Les données issues des formulaires et des contacts sont conservées
            pendant la durée nécessaire à la finalité poursuivie et au respect des
            obligations légales, généralement entre 1 et 5 ans selon les cas.
          </p>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Sécurité</h2>
          <p className={bodyText}>
            Nous appliquons des mesures techniques et organisationnelles telles
            que HTTPS, les contrôles d&apos;accès et les sauvegardes afin de protéger
            les données. Malgré ces mesures, aucun système n&apos;est invulnérable et
            tout incident sérieux serait traité conformément à la réglementation
            applicable.
          </p>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Droits des personnes</h2>
          <ul className={list}>
            <li>Droit d&apos;accès</li>
            <li>Droit de rectification</li>
            <li>Droit à l&apos;effacement</li>
            <li>Droit à la limitation et d&apos;opposition</li>
            <li>Droit à la portabilité lorsque cela est applicable</li>
          </ul>
          <p className={bodyText}>
            Pour exercer vos droits, contactez-nous à l&apos;adresse suivante :
            {" "}contact@pcblueprint.fr. Vous pouvez également saisir l&apos;autorité de
            protection des données compétente.
          </p>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Liens externes</h2>
          <p className={bodyText}>
            Le site peut contenir des liens vers des sites tiers. Cette politique
            ne s&apos;applique pas à ces sites. Nous vous invitons à consulter leurs
            propres politiques de confidentialité.
          </p>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Modifications de la politique</h2>
          <p className={bodyText}>
            Nous pouvons mettre à jour cette politique. La date d&apos;entrée en
            vigueur sera indiquée en haut de cette page et les changements
            substantiels seront signalés si nécessaire.
          </p>
        </section>

        <section className={sectionCard}>
          <h2 className={sectionTitle}>Contact</h2>
          <p className={bodyText}>
            Pour toute question relative aux données personnelles :
            {" "}contact@pcblueprint.fr
          </p>
        </section>
      </section>
    </main>
  </>
}
