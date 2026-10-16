import Lines from "@/components/request-demo/Lines";

type Text = { d: string[]; m?: string[] };

const t = (d: string, m?: string): Text => ({ d: [d], m: m ? [m] : undefined });

const concepts: { name: Text; behavior: string; export: string }[] = [
  {
    name: t("General engagement metadata"),
    behavior: "Visible to authorized participants/roles.",
    export: "Eligible when selected and the profile allows.",
  },
  {
    name: t("Role-restricted business data"),
    behavior: "Visible only to assigned roles.",
    export: "Included only after current role validation.",
  },
  {
    name: { d: ["Sensitive professional / identity", "evidence"], m: ["Sensitive professional / identity evidence"] },
    behavior: "Source summary/reference over raw payload.",
    export: "Excluded by default unless policy and purpose allow.",
  },
  {
    name: t("Sensitive financial data"),
    behavior: "Safe status/reference only.",
    export: "Never includes secrets; field masks apply.",
  },
  {
    name: { d: ["Dispute / investigation", "evidence"], m: ["Dispute / investigation evidence"] },
    behavior: "Highly scoped.",
    export: "Excluded unless the authorized case profile allows.",
  },
  {
    name: t("Buyer-private policy / rationale"),
    behavior: "Never shown in professional-facing views.",
    export: "Only internal authorized profiles, safe portions.",
  },
  {
    name: t("Secrets / credentials / tokens"),
    behavior: "Never rendered.",
    export: "Never exported through this destination.",
  },
];

const roles: { role: string; view: Text; act: Text; never: Text }[] = [
  {
    role: "Buyer / requester",
    view: t("Records relevant to their engagement and role"),
    act: t("Build/export permitted packages"),
    never: t("Procurement, legal, finance or org-wide rights"),
  },
  {
    role: "Professional / firm member",
    view: t("Shared participant-facing records"),
    act: t("Export own permitted records where supported"),
    never: t("Buyer-private policy logic or others’ restricted evidence"),
  },
  {
    role: "Procurement / program owner",
    view: t("Records within assigned scope"),
    act: t("Create governed evidence packages"),
    never: t("Legal/finance authority unless granted"),
  },
  {
    role: "Legal / compliance",
    view: t("Permissioned agreement, approval, dispute and evidence records"),
    act: t("Review/export within scope"),
    never: t("Universal tenant access by title alone"),
  },
  {
    role: "Finance / controller",
    view: t("Permitted commercial/milestone/payment-reference records"),
    act: t("Export reconciliation/review evidence"),
    never: t("Bank/payment secrets or dispute evidence"),
  },
  {
    role: "Approver",
    view: t("Decision records assigned/visible to them"),
    act: t("View/export permitted decision evidence"),
    never: t("Policy-edit or org-wide record access"),
  },
  {
    role: "Internal auditor / reviewer",
    view: t("Read-only evidence across audit scope"),
    act: t("Package/export where granted"),
    never: t("Mutation rights"),
  },
  {
    role: "Support",
    view: t("Diagnostic metadata needed to resolve issues"),
    act: t("Support-safe actions with audit trail"),
    never: t("Broad evidence access or export for convenience"),
  },
  {
    role: "Administrator",
    view: t("Administrative access as configured"),
    act: t("Manage approved settings/roles"),
    never: t("Automatic access to sensitive content"),
  },
];

/* Mobile (372px frame) line breaks per cell, keyed by the desktop text. */
const mobileBreaks: Record<string, string[]> = {
  "Records relevant to their engagement and role": ["Records relevant to their", "engagement and role"],
  "Build/export permitted packages": ["Build/export", "permitted packages"],
  "Procurement, legal, finance or org-wide rights": ["Procurement,", "legal, finance", "or org-wide", "rights"],
  "Shared participant-facing records": ["Shared participant-facing", "records"],
  "Export own permitted records where supported": ["Export own", "permitted records", "where supported"],
  "Buyer-private policy logic or others’ restricted evidence": [
    "Buyer-private",
    "policy logic or",
    "others’",
    "restricted",
    "evidence",
  ],
  "Create governed evidence packages": ["Create governed", "evidence packages"],
  "Legal/finance authority unless granted": ["Legal/finance", "authority", "unless granted"],
  "Permissioned agreement, approval, dispute and evidence records": [
    "Permissioned agreement,",
    "approval, dispute and evidence",
    "records",
  ],
  "Review/export within scope": ["Review/export", "within scope"],
  "Universal tenant access by title alone": ["Universal", "tenant access", "by title alone"],
  "Permitted commercial/milestone/payment-reference records": [
    "Permitted",
    "commercial/milestone/payment-",
    "reference records",
  ],
  "Export reconciliation/review evidence": ["Export", "reconciliation/review", "evidence"],
  "Bank/payment secrets or dispute evidence": ["Bank/payment", "secrets or", "dispute", "evidence"],
  "Decision records assigned/visible to them": ["Decision records", "assigned/visible to them"],
  "View/export permitted decision evidence": ["View/export", "permitted decision", "evidence"],
  "Policy-edit or org-wide record access": ["Policy-edit or", "org-wide", "record access"],
  "Read-only evidence across audit scope": ["Read-only evidence across audit", "scope"],
  "Package/export where granted": ["Package/export", "where granted"],
  "Mutation rights": ["Mutation", "rights"],
  "Diagnostic metadata needed to resolve issues": ["Diagnostic metadata needed to", "resolve issues"],
  "Support-safe actions with audit trail": ["Support-safe", "actions with audit", "trail"],
  "Broad evidence access or export for convenience": ["Broad", "evidence", "access or", "export for", "convenience"],
  "Administrative access as configured": ["Administrative access as", "configured"],
  "Manage approved settings/roles": ["Manage approved", "settings/roles"],
  "Automatic access to sensitive content": ["Automatic", "access to", "sensitive", "content"],
};

/* Desktop (1280px frame) explicit line breaks. */
const desktopBreaks: Record<string, string[]> = {
  "Export own permitted records where supported": ["Export own permitted records where", "supported"],
  "Buyer-private policy logic or others’ restricted evidence": [
    "Buyer-private policy logic or others’ restricted",
    "evidence",
  ],
  "Permissioned agreement, approval, dispute and evidence records": [
    "Permissioned agreement, approval, dispute and evidence",
    "records",
  ],
  "Permitted commercial/milestone/payment-reference records": [
    "Permitted commercial/milestone/payment-reference",
    "records",
  ],
  "Broad evidence access or export for convenience": ["Broad evidence access or export for", "convenience"],
};

function Cell({ text }: { text: Text }) {
  const key = text.d[0];
  return <Lines d={desktopBreaks[key] ?? text.d} m={mobileBreaks[key] ?? text.d} />;
}

const eyebrow =
  "font-[family-name:var(--font-geist-mono)] text-[10.5px] font-normal uppercase leading-[15.23px] tracking-[1.05px] text-[#2a313a]";
const rolesHead =
  "px-[18px] pb-[12.22px] pt-[11px] text-left align-top font-[family-name:var(--font-geist-mono)] text-[10.5px] font-medium uppercase leading-[15.23px] tracking-[0.84px] text-[#a7b0b8]";
const rolesCell =
  "whitespace-nowrap border-b border-[#2b3640] px-[18px] py-3 align-top text-[14px] leading-[20.3px] group-last:border-b-0";

export default function RecordsPrivacy() {
  return (
    <section
      id="privacy"
      className="mt-[63px] scroll-mt-40 border-y border-[#e2ddd3] bg-white py-16 lg:mt-[63px] lg:py-32"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 lg:px-20">
        {/* Heading */}
        <div className="flex flex-col gap-[19.07px] lg:grid lg:h-[150.91px] lg:grid-cols-12 lg:items-end lg:gap-x-6 lg:gap-y-0">
          <div className="flex flex-col gap-[19.19px] lg:col-span-7 lg:gap-5">
            <div className="flex items-center gap-[10px] font-[family-name:var(--font-geist-mono)] text-[12px] uppercase leading-[18.6px] tracking-[1.68px] text-[#0a6660]">
              <span className="h-px w-[18px] shrink-0 bg-[#0a6660]" />
              <span>Roles, privacy &amp; minimization</span>
            </div>
            <h2 className="pb-[0.54px] text-[34px] font-semibold leading-[35.36px] tracking-[-1.19px] text-[#141a21] lg:pb-0 lg:text-[54px] lg:leading-[56.16px] lg:tracking-[-1.89px]">
              Clear data boundaries,
              <br />
              <span className="text-[#0a6660]">enforced at the server.</span>
            </h2>
          </div>
          <p className="max-w-[656.37px] pb-[0.63px] pr-[116.91px] text-[16.5px] leading-[25.58px] text-[#565d67] lg:col-span-4 lg:col-start-9 lg:pb-0 lg:pr-0">
            <Lines
              d={["Recommended policy concepts — actual classification", "names stay implementation-controlled."]}
              m={["Recommended policy concepts —", "actual classification names stay", "implementation-controlled."]}
            />
          </p>
        </div>

        {/* Classification table (stacked cards below lg) */}
        <div className="border-t border-[#d3ccbf] pt-10">
          <table className="block w-full lg:table lg:table-fixed">
            <caption className="sr-only">Classification concepts, workspace behavior and default export</caption>
            <colgroup className="max-lg:hidden">
              <col className="w-[236px]" />
              <col className="w-[530px]" />
              <col />
            </colgroup>
            <thead className="max-lg:sr-only">
              <tr>
                <th scope="col" className={`border-b border-[#e2ddd3] pb-[10px] pr-4 pt-[9px] text-left ${eyebrow}`}>
                  Classification concept
                </th>
                <th scope="col" className={`border-b border-[#e2ddd3] pb-[10px] pr-4 pt-[9px] text-left ${eyebrow}`}>
                  Workspace behavior
                </th>
                <th scope="col" className={`border-b border-[#e2ddd3] pb-[10px] pt-[9px] text-left ${eyebrow}`}>
                  Default export
                </th>
              </tr>
            </thead>
            <tbody className="max-lg:block">
              {concepts.map((c) => (
                <tr
                  key={c.behavior}
                  className="max-lg:flex max-lg:flex-col max-lg:gap-1 max-lg:border-b max-lg:border-[#e2ddd3] max-lg:py-4"
                >
                  <th
                    scope="row"
                    className="text-left align-top text-[14.5px] font-semibold leading-[21px] text-[#141a21] max-lg:block lg:border-b lg:border-[#e2ddd3] lg:py-4 lg:pr-4"
                  >
                    <Cell text={c.name} />
                  </th>
                  <td className="align-top text-[14.5px] leading-[21px] text-[#2a313a] max-lg:block lg:border-b lg:border-[#e2ddd3] lg:py-4 lg:pr-4">
                    {c.behavior}
                  </td>
                  <td className="align-top text-[14.5px] leading-[21px] text-[#2a313a] max-lg:block lg:border-b lg:border-[#e2ddd3] lg:py-4">
                    {c.export}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Exclusion / Redaction */}
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="flex min-w-px flex-col gap-[7px] rounded-[22px] border border-[#e2ddd3] bg-white p-[22px] lg:flex-1 lg:gap-[7.25px]">
            <p className="pb-[0.75px] font-[family-name:var(--font-geist-mono)] text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[1.26px] text-[#0a6660]">
              Exclusion
            </p>
            <p className="text-[15px] leading-[22.5px] text-[#141a21]">
              <Lines
                d={["The record or field isn’t in the export. Used when revealing its existence is", "unnecessary or unsafe."]}
                m={["The record or field isn’t in the export. Used", "when revealing its existence is unnecessary or", "unsafe."]}
              />
            </p>
          </div>
          <div className="flex min-w-px flex-col gap-[7px] rounded-[22px] bg-[#0f151b] p-[22px] lg:flex-1 lg:gap-[7.25px] lg:pb-[24.75px] lg:pt-[21px]">
            <p className="pb-[0.75px] font-[family-name:var(--font-geist-mono)] text-[10.5px] font-medium uppercase leading-[15.75px] tracking-[1.26px] text-[#9ed6cf]">
              Redaction
            </p>
            <p className="text-[15px] leading-[22.5px] text-white">
              <Lines
                d={[
                  "A safe placeholder appears because disclosing the field’s existence is appropriate.",
                  "Policy-driven — never a cosmetic front-end action.",
                ]}
                m={[
                  "A safe placeholder appears because disclosing",
                  "the field’s existence is appropriate. Policy-",
                  "driven — never a cosmetic front-end action.",
                ]}
              />
            </p>
          </div>
        </div>

        {/* Roles & permissions (scrolls horizontally on mobile, as in Figma) */}
        <div className="overflow-x-auto rounded-[22px] border border-[#2b3640] bg-[#0f151b] max-lg:w-[373px] lg:w-full">
          <table className="w-[783.2px] table-fixed border-collapse text-left lg:w-full">
            <caption className="caption-top px-5 pb-[5.84px] pt-[17.5px] text-left text-[17px] font-semibold leading-[26.35px] text-white">
              Roles &amp; permissions
            </caption>
            <colgroup>
              <col className="w-[236.03px]" />
              <col className="w-[246.44px] lg:w-[407.27px]" />
              <col className="w-[169.22px] lg:w-[301.27px]" />
              <col className="w-[131.52px] lg:w-[333.44px]" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className={rolesHead}>Role</th>
                <th scope="col" className={rolesHead}>View</th>
                <th scope="col" className={rolesHead}>Act</th>
                <th scope="col" className={rolesHead}>
                  <Lines d={["Must not silently gain"]} m={["Must not", "silently gain"]} />
                </th>
              </tr>
            </thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r.role} className="group">
                  <th scope="row" className={`${rolesCell} font-semibold text-white`}>
                    {r.role}
                  </th>
                  <td className={`${rolesCell} text-[#c5ced5]`}>
                    <Cell text={r.view} />
                  </td>
                  <td className={`${rolesCell} text-[#c5ced5]`}>
                    <Cell text={r.act} />
                  </td>
                  <td className={`${rolesCell} text-[#e6c98f]`}>
                    <Cell text={r.never} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
