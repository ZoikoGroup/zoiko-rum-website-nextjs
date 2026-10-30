import {
  ContactSales,
  OnThisPageSubNav,
  ChooseYourPathSection,
  SalesInquirySection,
  WhatHappensNextSection,
  EvaluateWithoutGateSection,
  SalesFaqSection,
  ContactSalesClosingBoundary,
} from "@/components/contact-sales";

export default function ContactSalesPage() {
  return (
    <main>
      <ContactSales />
      <OnThisPageSubNav />
      <ChooseYourPathSection />
      <SalesInquirySection />
      <WhatHappensNextSection />
      <EvaluateWithoutGateSection />
      <SalesFaqSection />
      <ContactSalesClosingBoundary />
    </main>
  );
}
