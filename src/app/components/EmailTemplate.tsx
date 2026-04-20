import type { PcBlueprintFormData } from "../form/schema";
import { plans } from "../data/plans";

export enum EmailTemplateProps {
  some = "J'en ai quelques uns",
  none = "Je pars de zero",
  all = "J'ai deja tous les composants",
}

export enum EmailTemplateDelay {
  asap = "Des que possible",
  "one-month" = "D'ici 1 mois",
  "no-rush" = "Pas d'urgence",
}

const styles = {
  page: {
    margin: 0,
    padding: "24px 0",
    backgroundColor: "#f3f4f6",
    fontFamily: "Arial, Helvetica, sans-serif",
    color: "#130F26",
  },
  container: {
    width: "100%",
    maxWidth: "680px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    overflow: "hidden" as const,
    border: "1px solid #e5e7eb",
  },
  header: {
    backgroundColor: "#130F26",
    color: "#ffffff",
    padding: "32px 28px",
  },
  eyebrow: {
    margin: "0 0 12px",
    fontSize: "12px",
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    color: "#c8c6d6",
  },
  title: {
    margin: 0,
    fontSize: "34px",
    lineHeight: "1.15",
    fontWeight: 700,
  },
  subtitle: {
    margin: "12px 0 0",
    fontSize: "15px",
    lineHeight: "1.5",
    color: "#e6e6e6",
  },
  body: {
    padding: "28px",
  },
  section: {
    marginBottom: "28px",
  },
  sectionTitle: {
    margin: "0 0 14px",
    fontSize: "18px",
    lineHeight: "1.3",
    fontWeight: 700,
  },
  planCard: {
    border: "1px solid #d9d9de",
    borderRadius: "12px",
    padding: "18px",
    backgroundColor: "#fafafa",
  },
  planTitle: {
    margin: "0 0 8px",
    fontSize: "22px",
    lineHeight: "1.2",
    fontWeight: 700,
  },
  planPrice: {
    margin: "0 0 14px",
    fontSize: "18px",
    lineHeight: "1.2",
    fontWeight: 700,
  },
  list: {
    margin: 0,
    paddingLeft: "18px",
  },
  listItem: {
    marginBottom: "8px",
    fontSize: "15px",
    lineHeight: "1.5",
  },
  infoTable: {
    width: "100%",
    borderCollapse: "collapse" as const,
  },
  infoRow: {
    borderBottom: "1px solid #ececf1",
  },
  infoLabel: {
    width: "38%",
    padding: "12px 0",
    verticalAlign: "top" as const,
    fontSize: "14px",
    lineHeight: "1.5",
    fontWeight: 700,
    color: "#4b5563",
  },
  infoValue: {
    padding: "12px 0",
    verticalAlign: "top" as const,
    fontSize: "14px",
    lineHeight: "1.5",
  },
  cta: {
    display: "inline-block",
    marginTop: "8px",
    padding: "12px 18px",
    borderRadius: "8px",
    backgroundColor: "#130F26",
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: 700,
  },
} satisfies Record<string, React.CSSProperties>;

const formatValue = (value?: string | number) => {
  if (value === undefined || value === null) {
    return "Non renseigne";
  }

  if (typeof value === "string" && value.trim() === "") {
    return "Non renseigne";
  }

  return String(value);
};

export function EmailTemplate(informations: PcBlueprintFormData) {
  const selectedPlan =
    plans.find((plan) => plan.id === informations.planId) ?? plans[0];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <p style={styles.eyebrow}>PC Blueprint</p>
          <h1 style={styles.title}>Vous avez un nouveau client !</h1>
          <p style={styles.subtitle}>{new Date().toLocaleDateString("fr-FR")}</p>
        </div>

        <div style={styles.body}>
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Formule selectionnée</h2>
            <div style={styles.planCard}>
              <p style={styles.planTitle}>{selectedPlan.title}</p>
              <p style={styles.planPrice}>{selectedPlan.price} EUR</p>
              <ul style={styles.list}>
                {selectedPlan.advantages.map((advantage) => (
                  <li key={advantage} style={styles.listItem}>
                    {advantage}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Coordonnées</h2>
            <table style={styles.infoTable} role="presentation">
              <tbody>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Nom</td>
                  <td style={styles.infoValue}>{formatValue(informations.nom)}</td>
                </tr>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Prenom</td>
                  <td style={styles.infoValue}>{formatValue(informations.prenom)}</td>
                </tr>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Email</td>
                  <td style={styles.infoValue}>{formatValue(informations.email)}</td>
                </tr>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Téléphone</td>
                  <td style={styles.infoValue}>{formatValue(informations.telephone)}</td>
                </tr>
              </tbody>
            </table>
            <a href={`mailto:${informations.email}`} style={styles.cta}>
              Contacter le client
            </a>
          </div>

          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Besoins exprimés</h2>
            <table style={styles.infoTable} role="presentation">
              <tbody>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Usage principal</td>
                  <td style={styles.infoValue}>{formatValue(informations.usage)}</td>
                </tr>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Details de l&apos;usage</td>
                  <td style={styles.infoValue}>
                    {formatValue(informations.workDetails)}
                  </td>
                </tr>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Composants deja achetes</td>
                  <td style={styles.infoValue}>
                    {EmailTemplateProps[informations.ownedComponents]}
                  </td>
                </tr>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Liste des composants</td>
                  <td style={styles.infoValue}>
                    {formatValue(informations.ownedComponentsDetails)}
                  </td>
                </tr>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Budget</td>
                  <td style={styles.infoValue}>{formatValue(informations.budget)} EUR</td>
                </tr>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Delai souhaite</td>
                  <td style={styles.infoValue}>
                    {EmailTemplateDelay[informations.delay]}
                  </td>
                </tr>
                <tr style={styles.infoRow}>
                  <td style={styles.infoLabel}>Dernier mot</td>
                  <td style={styles.infoValue}>{formatValue(informations.details)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
