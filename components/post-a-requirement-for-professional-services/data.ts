import { SIGN_IN_URL } from "@/components/directory/links";

export const exampleRows = [
  ["Category", "Consulting"],
  ["Description", "Review our draft internal process and provide recommendations."],
  ["Expected outcome", "A written set of recommendations."],
  ["Delivery mode", "Remote"],
  ["Timing", "Flexible"],
  ["Estimated budget", "Not specified"],
];

export const statuses = [
  { title: "Draft", text: "Private and editable. It has not been submitted, and providers can’t see it." },
  { title: "Submitting", text: "Your requirement is being sent. This is not confirmation yet." },
  { title: "Received", text: "Intake has confirmed it and given you a reference. Review may still follow." },
  { title: "Review required", text: "Your organization or the platform needs to check it first." },
  { title: "Published or routed", text: "Shown only when the actual status is confirmed." },
  { title: "Closed or withdrawn", text: "No longer active, under the policy that applies." },
];

export const accessRows = [
  ["You, the requester", "Your own drafts and submitted requirements"],
  ["Your organization", "Only members with the right role in that workspace"],
  ["Approvers and reviewers", "Only records assigned to them, with limited fields"],
  ["Providers", "Never your draft. Only approved details, after authorized sharing"],
  ["Support", "The least needed to help, with access recorded"],
];

export const guides = [
  {
    title: "Individual buyer",
    steps: ["Describe your need", "Add any preferences", "Choose who can see it", "Review and submit"],
    note: "You receive one reference once your requirement is confirmed.",
  },
  {
    title: "Organization requester",
    steps: ["Sign in to the right workspace", "Describe the need", "Choose who can see it", "Submit for any required review"],
    note: "Your organization may need to check a requirement first.",
  },
  {
    title: "Returning requester",
    steps: ["Select Continue draft", "Check your earlier details", "Complete the remaining steps", "Review and submit"],
    note: "A draft saved on this page stays in the browser you used.",
  },
  {
    title: "Procurement approver",
    steps: ["Sign in to your workspace", "Open the record assigned to you", "Review scope and visibility", "Record your decision there"],
    note: "Approvals are handled in your workspace, not on this page.",
  },
  {
    title: "Coming from Browse Firms",
    steps: ["Select Start requirement", "Describe what you couldn’t find", "Add any preferences", "Review and submit"],
    note: "Your firm search and filters are not carried over.",
  },
];

export const relatedLinks = [
  { need: "Research firms first", label: "Browse Firms", href: "/browse-professional-services-firms" },
  { need: "Find an individual", label: "Browse Professionals", href: "/find-professionals" },
  { need: "Find a type of work", label: "Browse Services", href: "/browse-services" },
  // Saved searches live in the signed-in app.
  { need: "Manage saved searches", label: "Saved Searches", href: SIGN_IN_URL },
  { need: "Check a credential", label: "Professional Verification", href: "/professional-verification" },
  { need: "Manage proposals and contracts", label: "Contracts & Controls", href: "/contracts-and-controls" },
  { need: "Understand the platform", label: "Platform Overview", href: "/how-it-works" },
  { need: "Get help", label: "Customer Support", href: "/contact" },
];

export const faqs = [
  { q: "What should I include?", a: "Explain the scope, the deliverables you expect, and any constraints or context. Include only what someone needs to understand the work." },
  { q: "Who will see my requirement?", a: "Providers never see your draft. After you submit, access depends on role and workspace, and providers see only approved details after authorized sharing." },
  { q: "What happens after I submit?", a: "Once intake confirms your requirement, you receive a reference. Your organization or the platform may still need to review it." },
  { q: "Am I committing to buy anything?", a: "No. Submitting a requirement does not create an award, contract or payment." },
  { q: "Will I get responses?", a: "Responses are not guaranteed. They depend on your requirement, who it is shared with and whether providers choose to respond." },
  { q: "Do I need a budget or dates?", a: "No. Both are optional. If you leave them out, they are shown as not specified." },
  { q: "Can I attach documents?", a: "Not on this page. Describe the work in the form, and leave out confidential information." },
  { q: "What if my connection drops while submitting?", a: "Don’t assume it was received. A requirement is confirmed only when you have a reference, so check its status before you submit again." },
];
