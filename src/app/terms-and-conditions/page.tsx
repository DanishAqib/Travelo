import { LegalDocument, type LegalDocumentData } from "@/components/legal/legal-document";
import terms from "@/content/legal/terms-and-conditions.json";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "The terms and conditions that govern use of the Travelo Services website, mobile applications and booking platform for passengers, drivers and businesses.",
});

export default function TermsPage() {
  return <LegalDocument title="Terms & Conditions" document={terms as LegalDocumentData} />;
}
