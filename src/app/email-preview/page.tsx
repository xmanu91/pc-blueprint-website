import { EmailTemplate } from "../components/EmailTemplate";
import type { PcBlueprintFormData } from "../form/schema";
import { css } from "../../../styled-system/css";

const previewPage = css({
  minHeight: "100vh",
  background: "#f5f5f5",
  padding: { base: "24px 16px", md: "48px 24px" },
  display: "flex",
  justifyContent: "center",
});

const previewCard = css({
  width: "100%",
  maxWidth: "720px",
  background: "#ffffff",
  borderRadius: "16px",
  padding: { base: "20px", md: "32px" },
  boxShadow: "0 12px 40px rgba(0, 0, 0, 0.08)",
});

const previewData: PcBlueprintFormData = {
  planId: "vip",
  nom: "Dupont",
  prenom: "Jean",
  email: "jean.dupont@exemple.com",
  telephone: 612345678,
  usage: "professionnel",
  workDetails: "Je fais du developpement web avec Docker, VS Code et un peu de montage video.",
  ownedComponents: "some",
  ownedComponentsDetails: "J'ai deja le boitier, l'alimentation et un SSD NVMe.",
  budget: "1800",
  delay: "one-month",
  details: "Je veux une machine silencieuse, plutot sobre, sans RGB.",
};

export default function EmailPreviewPage() {
  return (
    <main className={previewPage}>
      <div className={previewCard}>
        <EmailTemplate {...previewData} />
      </div>
    </main>
  );
}
