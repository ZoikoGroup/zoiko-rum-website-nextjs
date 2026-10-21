import {
  PaymentProtection,
  OnThisPageNav,
  PaymentProtectionMeaning,
  PaymentProtectionFlow,
  PaymentProtectionFunding,
  PaymentProtectionAcceptance,
  PaymentProtectionPayout,
  PaymentProtectionHolds,
  PaymentProtectionRefunds,
  PaymentProtectionFees,
  PaymentProtectionProfessionals,
  PaymentProtectionRecords,
  PaymentProtectionFAQ,
} from "@/components/how-payment-protection-works";

export default function HowPaymentWorksPage() {
  return (
    <main>
      <PaymentProtection />
      <OnThisPageNav />
      <PaymentProtectionMeaning />
      <PaymentProtectionFlow />
      <PaymentProtectionFunding />
      <PaymentProtectionAcceptance />
      <PaymentProtectionPayout />
      <PaymentProtectionHolds />
      <PaymentProtectionRefunds />
      <PaymentProtectionFees />
      <PaymentProtectionProfessionals />
      <PaymentProtectionRecords />
      <PaymentProtectionFAQ />
    </main>
  );
}
