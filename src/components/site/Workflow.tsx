/* ==================================================================
   WORKFLOWS — how a project's GHL automations are drawn
   - WorkflowSection: one workflow (steps grid + numbered notes)
   - PipelineGrid: the CRM pipeline stages
   - ApexNurtureDiagram: hand-drawn flowchart for the Apex Roofing
     lead nurture (large screens only; phones get the steps grid)
   ================================================================== */

import { useId } from "react";
import type { Workflow, WorkflowStep } from "@/data/site";
import { cn } from "@/lib/utils";
import { InkGrid, NoteNumber, SectionHead } from "./Kit";

const pad = (n: number) => String(n).padStart(2, "0");
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const KIND_LABEL: Record<WorkflowStep["kind"], string> = {
  trigger: "Trigger",
  action: "",
  wait: "Wait",
  check: "Check",
  end: "",
};

/* ---------- Steps as a grid of cells; branches get their own cells ---------- */
function StepsGrid({ steps }: { steps: WorkflowStep[] }) {
  return (
    <InkGrid as="ol" min={220} twoUp className="text-[15px]">
      {steps.flatMap((s, i) => {
        const label =
          s.kind === "wait" ? capitalize(s.label.replace(/^wait\s+/i, "")) : s.kind === "end" ? "END" : s.label;

        const step = (
          <li
            key={i}
            className={cn(
              "flex min-w-0 flex-col gap-2 px-4 py-4 md:px-5 md:py-[18px]",
              s.kind === "trigger" && "bg-lm-accent",
              s.kind === "wait" && "bg-lm-paper",
              s.kind === "end" && "bg-lm-ink text-white",
              (s.kind === "action" || s.kind === "check") && "bg-white",
            )}
          >
            <span
              className={cn(
                "font-mono text-[11px] uppercase",
                s.kind === "end" ? "text-[#C8C8C2]" : s.kind !== "trigger" && "text-lm-muted",
              )}
            >
              {pad(i + 1)}
              {KIND_LABEL[s.kind] && ` · ${KIND_LABEL[s.kind]}`}
            </span>
            <b className="flex items-start justify-between gap-2">
              {label}
              {s.note && <NoteNumber n={s.note} />}
            </b>
            {s.detail && <span className="text-[13.5px] leading-normal text-lm-body">{s.detail}</span>}
          </li>
        );

        const branches = (s.branches ?? []).map((b) => (
          <li key={`${i}-${b.when}`} className="flex min-w-0 flex-col gap-2 bg-white px-4 py-4 md:px-5 md:py-[18px]">
            <span className="font-mono text-[11px] uppercase text-lm-muted">If {b.when}</span>
            <b>→ {b.then}</b>
          </li>
        ));

        return [step, ...branches];
      })}
    </InkGrid>
  );
}

/* ---------- Numbered notes that explain the orange markers ---------- */
function Notes({ notes, className }: { notes: { title: string; text: string }[]; className?: string }) {
  return (
    <ol className={cn("min-w-0 border-t-[1.5px] border-lm-ink", className)}>
      {notes.map((n, i) => (
        <li key={n.title} className="flex gap-3.5 border-b border-lm-rule py-[22px]">
          <NoteNumber n={i + 1} />
          <span className="flex flex-col gap-1.5">
            <b className="text-[17px]">{n.title}</b>
            <span className="text-[15px] leading-[1.55] text-lm-body">{n.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- CRM pipeline stages; "Won" (or the last stage) is highlighted ---------- */
export function PipelineGrid({ stages }: { stages: string[] }) {
  const won = stages.findIndex((s) => /^won$/i.test(s));
  const highlight = won >= 0 ? won : stages.length - 1;
  return (
    <div>
      <div className="border border-b-0 border-lm-ink bg-white px-4 py-3 font-mono text-[11.5px] tracking-[0.04em]">
        CRM PIPELINE · {stages.length} STAGES
      </div>
      <InkGrid min={160} twoUp>
        {stages.map((s, i) => (
          <div key={s} className={cn("flex flex-col gap-1.5 px-4 py-[18px]", i === highlight ? "bg-lm-accent" : "bg-white")}>
            <span className={cn("font-mono text-[11px]", i !== highlight && "text-lm-muted")}>{pad(i + 1)}</span>
            <b className="text-base">{s}</b>
          </div>
        ))}
      </InkGrid>
    </div>
  );
}

/* ---------- Apex Roofing lead nurture flowchart (SVG) ---------- */
type Box = { x: number; y: number; w: number; h: number; text: string; kind?: "trigger" | "wait" | "stop" };

const BOXES: Box[] = [
  { x: 32, y: 48, w: 236, h: 48, text: "Form submitted", kind: "trigger" },
  { x: 32, y: 144, w: 236, h: 48, text: "Email: free roofing guide" },
  { x: 32, y: 240, w: 236, h: 48, text: "Tag: roofing-lead" },
  { x: 32, y: 336, w: 236, h: 48, text: "Pipeline: New Lead" },
  { x: 32, y: 432, w: 236, h: 48, text: "Wait 1 day", kind: "wait" },
  { x: 324, y: 264, w: 192, h: 48, text: "Stop: no more emails", kind: "stop" },
  { x: 600, y: 432, w: 236, h: 48, text: "Pipeline: Nurturing" },
  { x: 600, y: 528, w: 236, h: 48, text: "Email: 2nd follow-up" },
  { x: 600, y: 624, w: 236, h: 48, text: "Wait 3 days", kind: "wait" },
  { x: 324, y: 744, w: 192, h: 48, text: "Stop: no more emails", kind: "stop" },
  { x: 600, y: 864, w: 236, h: 48, text: "Email: 3rd follow-up" },
];

/** "Booked yet?" decision diamonds (top-left corner of a 192×96 box) */
const DIAMONDS = [
  { x: 324, y: 408 },
  { x: 622, y: 720 },
];

/** arrows: [x1, y1, x2, y2] */
const ARROWS: [number, number, number, number][] = [
  [150, 96, 150, 139],
  [150, 192, 150, 235],
  [150, 288, 150, 331],
  [150, 384, 150, 427],
  [268, 456, 319, 456],
  [420, 408, 420, 317],
  [516, 456, 595, 456],
  [718, 480, 718, 523],
  [718, 576, 718, 619],
  [718, 672, 718, 715],
  [718, 816, 718, 859],
  [718, 912, 718, 955],
  [622, 768, 521, 768],
];

const ANSWERS = [
  { x: 448, y: 360, text: "Yes" },
  { x: 558, y: 436, text: "No" },
  { x: 746, y: 839, text: "No" },
  { x: 570, y: 748, text: "Yes" },
];

const MARKERS = [
  { x: 293, y: 264, n: 1 },
  { x: 503, y: 423, n: 2 },
  { x: 859, y: 456, n: 3 },
];

function ApexNurtureDiagram() {
  const arrowId = `arrow-${useId().replace(/:/g, "")}`;
  const accent = { fill: "var(--lm-accent)" };
  return (
    <svg
      viewBox="0 0 880 1048"
      className="block h-auto w-full"
      role="img"
      aria-label="Lead nurture workflow: form submitted, guide emailed, lead tagged and added to the pipeline. After each wait the workflow checks whether the lead booked; if yes the emails stop, if no the follow-up continues."
      fontFamily="'IBM Plex Mono', ui-monospace, monospace"
      fontSize={13}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 4 4" refX="2" refY="2" markerWidth="4" markerHeight="4" orient="auto">
          <path d="M0 0 L4 2 L0 4 Z" fill="#141414" />
        </marker>
      </defs>

      {ARROWS.map(([x1, y1, x2, y2], i) => (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#141414"
          strokeWidth={2}
          strokeLinecap="round"
          markerEnd={`url(#${arrowId})`}
        />
      ))}

      {BOXES.map((b, i) => (
        <g key={i}>
          <rect
            x={b.x + 0.75}
            y={b.y + 0.75}
            width={b.w - 1.5}
            height={b.h - 1.5}
            fill={b.kind === "wait" || b.kind === "stop" ? "#EDEDE8" : "#FFFFFF"}
            style={b.kind === "trigger" ? accent : undefined}
            stroke="#141414"
            strokeWidth={1.5}
            strokeDasharray={b.kind === "wait" ? "5 4" : undefined}
          />
          <text
            x={b.kind === "stop" ? b.x + b.w / 2 : b.x + 14}
            y={b.y + b.h / 2}
            dominantBaseline="central"
            textAnchor={b.kind === "stop" ? "middle" : "start"}
            fill="#141414"
          >
            {b.kind === "trigger" && <tspan fontWeight={700}>TRIGGER · </tspan>}
            {b.text}
          </text>
        </g>
      ))}

      {DIAMONDS.map((d, i) => (
        <g key={i}>
          <polygon
            points={`${d.x + 96},${d.y} ${d.x + 192},${d.y + 48} ${d.x + 96},${d.y + 96} ${d.x},${d.y + 48}`}
            fill="#141414"
          />
          <text x={d.x + 96} y={d.y + 48} dominantBaseline="central" textAnchor="middle" fill="#FFFFFF" fontWeight={600}>
            Booked yet?
          </text>
        </g>
      ))}

      <rect x={658} y={960} width={120} height={40} rx={20} fill="#141414" />
      <text x={718} y={980} dominantBaseline="central" textAnchor="middle" fill="#FFFFFF" fontWeight={600}>
        END
      </text>

      {ANSWERS.map((a, i) => (
        <text key={i} x={a.x} y={a.y} dominantBaseline="central" textAnchor="middle" fill="#141414" fontWeight={600}>
          {a.text}
        </text>
      ))}

      {MARKERS.map((m) => (
        <g key={m.n}>
          <circle cx={m.x} cy={m.y} r={12.25} style={accent} stroke="#141414" strokeWidth={1.5} />
          <text
            x={m.x}
            y={m.y}
            dominantBaseline="central"
            textAnchor="middle"
            fill="#141414"
            fontSize={12}
            fontWeight={600}
          >
            {m.n}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* ---------- One workflow section on a project page ---------- */
export function WorkflowSection({
  workflow,
  index,
  total,
  pipeline,
}: {
  workflow: Workflow;
  index: number;
  total: number;
  /** pipeline stages to show under the last workflow */
  pipeline?: string[];
}) {
  const drawn = workflow.diagram === "apex-lead-nurture";
  return (
    <section className="border-t border-lm-ink">
      <div className="wrap flex flex-col gap-8 py-16 md:gap-10 md:py-24">
        <SectionHead
          eyebrow={total > 1 ? `Workflow ${index + 1} of ${total}` : "Workflow"}
          title={workflow.title}
          intro={workflow.intro}
        />
        {drawn ? (
          <>
            <div className="hidden flex-wrap items-start gap-10 md:flex">
              <div className="dots min-w-0 flex-[3_1_640px] border-[1.5px] border-lm-ink bg-white xl:max-w-[884px]">
                <ApexNurtureDiagram />
              </div>
              {workflow.notes && <Notes notes={workflow.notes} className="flex-[1_1_260px]" />}
            </div>
            <div className="flex flex-col gap-6 md:hidden">
              <StepsGrid steps={workflow.steps} />
              {workflow.notes && <Notes notes={workflow.notes} />}
            </div>
          </>
        ) : (
          <>
            <StepsGrid steps={workflow.steps} />
            {workflow.notes && <Notes notes={workflow.notes} />}
          </>
        )}
        {pipeline && <PipelineGrid stages={pipeline} />}
      </div>
    </section>
  );
}
