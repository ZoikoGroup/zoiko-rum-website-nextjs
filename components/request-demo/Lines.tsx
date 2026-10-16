import { Fragment } from "react";

type LinesProps = {
  /** Lines shown from the lg breakpoint up (desktop design). */
  d: string[];
  /** Lines shown below lg (mobile design). Falls back to `d`. */
  m?: string[];
};

function renderLines(lines: string[]) {
  return lines.map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ));
}

/** Renders the exact line breaks of the desktop and mobile Figma frames. */
export default function Lines({ d, m }: LinesProps) {
  if (!m || m.join("\n") === d.join("\n")) return <>{renderLines(d)}</>;
  return (
    <>
      <span className="hidden lg:inline">{renderLines(d)}</span>
      <span className="lg:hidden">{renderLines(m)}</span>
    </>
  );
}
