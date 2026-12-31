export interface Draft {
  title: string;
  category: string;
  description: string;
  outcome: string;
  delivery: string;
  timing: string;
  budget: string;
  visibility: string;
}

export const emptyDraft: Draft = {
  title: "",
  category: "",
  description: "",
  outcome: "",
  delivery: "",
  timing: "",
  budget: "",
  visibility: "",
};

export const steps = [
  { label: "Need", title: "Describe your need" },
  { label: "Preferences", title: "Add your preferences" },
  { label: "Visibility", title: "Choose who can see it" },
  { label: "Review", title: "Review your requirement" },
];

export const categories = [
  "Strategy & Consulting",
  "Technology & AI",
  "Finance & Accounting",
  "Legal & Compliance",
  "Marketing & Growth",
  "Design & Creative",
  "People & HR",
  "Engineering & Architecture",
];

export const TITLE_MAX = 120;
export const DESCRIPTION_MAX = 4000;

export type Errors = Partial<Record<keyof Draft, string>>;

export function validate(step: number, draft: Draft): Errors {
  const errors: Errors = {};
  if (step === 0) {
    if (!draft.title.trim()) errors.title = "Enter a requirement title.";
    if (!draft.category) errors.category = "Select a service category.";
    if (!draft.description.trim()) errors.description = "Describe the work you need.";
  }
  if (step === 2 && !draft.visibility) errors.visibility = "Choose who can see your requirement.";
  return errors;
}

const STORAGE_KEY = "zoikorum:requirement-draft";

// Drafts stay in this browser until requirement intake has an API.
export function saveDraft(draft: Draft, step: number): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ draft, step }));
    return true;
  } catch {
    return false;
  }
}

export function loadDraft(): { draft: Draft; step: number } | null {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!stored?.draft) return null;
    const draft = { ...emptyDraft };
    for (const key of Object.keys(emptyDraft) as (keyof Draft)[]) {
      if (typeof stored.draft[key] === "string") draft[key] = stored.draft[key];
    }
    return { draft, step: steps[stored.step] ? stored.step : 0 };
  } catch {
    return null;
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage is blocked, so nothing was saved.
  }
}
