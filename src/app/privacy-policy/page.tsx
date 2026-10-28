import { LegalDocument, type LegalDocumentData } from "@/components/legal/legal-document";
import privacy from "@/content/legal/privacy-policy.json";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Travelo Services collects, uses, shares, protects and retains personal data for passengers, drivers, fleet operators and website visitors.",
});

export default function PrivacyPolicyPage() {
  return <LegalDocument title="Privacy Policy" document={privacy as LegalDocumentData} />;
}
