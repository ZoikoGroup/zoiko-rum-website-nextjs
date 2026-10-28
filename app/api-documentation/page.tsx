import type { Metadata } from "next";
import {
  ApiDocsTop,
  HowToReadSection,
  ApiLifecycleSection,
  FourQuestionsSection,
  LinkedSection,
  ApiDocsFaqSection,
  ApiDocsFinalCta,
} from "@/components/api-documentation";

export const metadata: Metadata = {
  title: "API Documentation — ZoikoRum",
  description:
    "Source-controlled ZoikoRum API contracts, version context, schemas, examples and errors — published only where approved and current.",
};

export default function ApiDocumentationPage() {
  return (
    <>
      <ApiDocsTop />
      <HowToReadSection />
      <ApiLifecycleSection />
      <FourQuestionsSection />
      <LinkedSection />
      <ApiDocsFaqSection />
      <ApiDocsFinalCta />
    </>
  );
}
