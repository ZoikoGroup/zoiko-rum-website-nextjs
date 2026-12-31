import { SIGN_IN_URL } from "@/components/directory/links";

export type DeliveryMode = "Remote" | "On-site";
export type FirmCategory = "Consulting" | "Technology";
export type FirmCheck =
  | "Check details unavailable"
  | "Not evaluated"
  | "In review"
  | "Attention required";
export type FirmArt = "tower" | "slant" | "classical" | "arch";

export interface Firm {
  id: string;
  name: string;
  category: FirmCategory;
  office: string;
  delivery: DeliveryMode[];
  check: FirmCheck;
  art: FirmArt;
}

// Synthetic examples only. Replace with directory results once they are available.
export const firms: Firm[] = [
  { id: "a", name: "Example Firm A", category: "Consulting", office: "Not provided", delivery: ["Remote"], check: "Check details unavailable", art: "tower" },
  { id: "b", name: "Example Firm B", category: "Technology", office: "Not provided", delivery: ["On-site"], check: "Not evaluated", art: "slant" },
  { id: "c", name: "Example Firm C", category: "Consulting", office: "Not provided", delivery: ["Remote", "On-site"], check: "In review", art: "classical" },
  { id: "d", name: "Example Firm D", category: "Technology", office: "Not provided", delivery: ["Remote"], check: "Attention required", art: "arch" },
];

export const checkColors: Record<FirmCheck, string> = {
  "Check details unavailable": "bg-[#8E9499]",
  "Not evaluated": "bg-[#8E9499]",
  "In review": "bg-[#0B6E69]",
  "Attention required": "bg-[#B0832B]",
};

export const cardParts = [
  { title: "Firm identity", text: "The firm’s name, with an approved logo or neutral initials." },
  { title: "Relevant services", text: "A public summary with approved categories and service tags." },
  { title: "Office and delivery", text: "Where the office is and how the firm works, labeled separately." },
  { title: "Scoped checks", text: "What was checked, its status and how current it is." },
  { title: "View firm", text: "Opens the profile, which holds the authoritative detail." },
];

export const checkRows = [
  { subject: "Entity", tells: "Confirms the organization’s identity or existence", doesnt: "Says nothing about its individual professionals" },
  { subject: "Member", tells: "Belongs to an individual’s own verification record", doesnt: "Is never inherited from the firm" },
  { subject: "Credential", tells: "Names an exact type, person and jurisdiction", doesnt: "Is not implied by a firm check" },
  { subject: "Standing", tells: "Is its own status, held by the source", doesnt: "Is not proven by a current credential" },
  { subject: "Eligibility", tells: "Applies to a specific service or market", doesnt: "Is separate from standing and identity" },
];

export const statuses = [
  { title: "Not evaluated", text: "Shown only when the source says so." },
  { title: "In review", text: "No implied completion or time promise." },
  { title: "Current / confirmed", text: "Exact dimension, subject, scope and currentness." },
  { title: "Attention required / expired", text: "Source wording. Not a claim of misconduct." },
  { title: "Revoked / not current", text: "The earlier positive result is removed." },
  { title: "Source unavailable", text: "Check details can’t be retrieved right now." },
  { title: "Not applicable / restricted", text: "A safe label, only where allowed." },
];

export const guides = [
  {
    title: "Guest buyer",
    steps: ["Open Browse Firms", "Search by name or service", "View a result", "Open the firm profile"],
    note: "Public details don’t require you to register.",
  },
  {
    title: "Service-first buyer",
    steps: ["Choose a service category", "Add a delivery mode", "Apply filters", "Compare the firm cards"],
    note: "Not sure of the category? Start with Browse Services.",
  },
  {
    title: "Returning buyer",
    steps: ["Sign in to your account", "Open Saved Searches", "Run the search again", "Review current firm details"],
    note: "Details can change between visits, so read each status again.",
  },
  {
    title: "Enterprise procurement",
    steps: ["Filter by category and status", "Read what each check covers", "Open the firm profile", "Continue in your procurement workflow"],
    note: "Approvals and awards stay outside Browse Firms.",
  },
  {
    title: "Firm administrator",
    steps: ["Search for your firm", "Review its public details", "Note anything incorrect", "Contact Customer Support"],
    note: "Browse Firms is read-only. Changes are not made from this page.",
  },
  {
    title: "Professional visitor",
    steps: ["Search by firm name", "Read the firm’s services", "Check firm and member facts separately", "Open Browse Professionals for individuals"],
    note: "A firm’s check is never inherited by its professionals.",
  },
  {
    title: "No suitable firm",
    steps: ["Clear one or more filters", "Try a broader search", "Open Post a Requirement", "Preview and confirm your requirement"],
    note: "Nothing is submitted automatically.",
  },
];

export const relatedLinks = [
  { need: "Find an individual", label: "Browse Professionals", href: "/find-professionals" },
  { need: "Find a type of work", label: "Browse Services", href: "/browse-services" },
  { need: "Describe an unmet need", label: "Post a Requirement", href: "/post-a-requirement-for-professional-services" },
  // Saved searches live in the signed-in app.
  { need: "Return to a search later", label: "Saved Searches", href: SIGN_IN_URL },
  { need: "Check a credential", label: "Professional Verification", href: "/professional-verification" },
  { need: "Understand the provider’s role", label: "Professional Disclaimer", href: "/professional-disclaimer" },
  { need: "Understand the platform", label: "Platform Overview", href: "/how-it-works" },
  { need: "Resolve an issue", label: "Customer Support", href: "/contact" },
];

export const faqs = [
  { q: "What is a firm on ZoikoRum?", a: "An independent professional-services organization. Firms deliver their own services under applicable engagement terms. ZoikoRum provides the infrastructure." },
  { q: "How does search work?", a: "Enter a firm name or service, then select Search. You can narrow the results with filters for category, office location, delivery mode and verification status." },
  { q: "How are results ordered?", a: "By name, A to Z, unless you change the sort. The order is not a ranking or a recommendation." },
  { q: "What does a verification check mean?", a: "It describes one defined check, its subject and its status. It does not guarantee suitability, performance or outcomes, and it does not extend to the firm’s individual professionals." },
  { q: "Why does a card say “Not provided”?", a: "The source has not supplied that detail. It is shown as missing rather than estimated, and it is not a negative finding about the firm." },
  { q: "What if results are unavailable?", a: "Try again later, or clear your filters and search again. You can also use Post a Requirement to describe what you need." },
  { q: "Does saving a search turn on alerts?", a: "No. Saving a search only keeps its terms and filters so you can return to them." },
  { q: "Some firm details look wrong. What should I do?", a: "Contact Customer Support with the firm’s name and the detail that looks wrong. Avoid including confidential information in your message." },
];
