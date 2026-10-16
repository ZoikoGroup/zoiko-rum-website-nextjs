import {
  DescribeTheWorkKeepControl,
  PostRequirementOnThisPageNavigation,
  FourThingsAProfessionalNeedsToKnow,
  RequirementComposer,
  UnderstandTheNeedSurfaceFit,
  PostingARequirementAnswered,
  DescribeItOnceContinueWithClarity,
} from "@/components/post-a-requirement";

export default function PostARequirementPage() {
  return (
    <main>
      <DescribeTheWorkKeepControl />
      <PostRequirementOnThisPageNavigation />
      <FourThingsAProfessionalNeedsToKnow />
      <RequirementComposer />
      <UnderstandTheNeedSurfaceFit />
      <PostingARequirementAnswered />
      <DescribeItOnceContinueWithClarity />
    </main>
  );
}
