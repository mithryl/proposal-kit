import type { Proposal } from "./types";

// Fictional demonstration. Never put real customer records in a public repository.
const example: Proposal = {
  slug: "demo",
  client: { name: "Kestrel", preparedFor: "Kestrel Heating & Air (fictional)" },
  preparedBy: { company: "Mithryl Labs" },
  preparedDate: "Sample edition",
  title: "A shared dispatch board for field crews",
  hero: { eyebrow: "Proposal Kit · Interactive demo · Fictional data" },
  sections: {
    situation: [
      "Dispatchers schedule service calls on a whiteboard. Technicians get a photo at the start of each shift. When the schedule changes, someone has to call each crew."
    ],
    problems: [
      { title: "The photo goes stale", body: "A cancelled visit can still appear on the copy in a truck." },
      { title: "A busy phone line", body: "Dispatchers call several people to find the nearest available crew." }
    ],
    solutionNarrative: [
      "Give the office a single calendar and each technician a mobile view of today’s jobs. When a dispatcher moves a visit, the assigned crew sees the new time and acknowledges the change."
    ],
    deliverables: [
      { title: "Dispatch calendar", body: "Assign a crew, see overlapping appointments and move jobs between days." },
      { title: "Mobile route sheet", body: "See each visit in order and mark it complete from a phone." },
      { title: "Change log", body: "Review who moved an appointment and which crews confirmed it." }
    ],
    scope: ["One dispatch office and two pilot crews.", "Billing and vehicle tracking stay in the existing tools."],
    whyMithryl: [
      { title: "A pilot before rollout", body: "Test a full shift with two crews before inviting the rest of the team." },
      { title: "A clear handoff", body: "Practice a last-minute reassignment together and leave the dispatch team with a short field guide." }
    ],
    timeline: "Three weeks for the pilot, including one week of field testing.",
    requirements: ["A sample schedule with fictional visits", "A dispatcher to review the pilot"],
    futurePhases: ["Expand the board to more crews after the pilot review."]
  },
  pricing: {
    total: 3000,
    flatFeeBlurb: "Illustrative figures for this demo only. This is not a quote.",
    schedule: [
      { label: "Pilot kickoff", amount: 1000 },
      { label: "Field trial", amount: 1000 },
      { label: "Handoff", amount: 1000 }
    ]
  },
  intake: {
    title: "Plan the sample pilot",
    intro: "Use fictional answers only. This form runs in your browser. It cannot accept an agreement, send email or save your responses.",
    sections: [
      { title: "Pilot team", fields: [
        { kind: "text", name: "crew", label: "Crew nickname", placeholder: "Example crew", required: true },
        { kind: "select", name: "schedule", label: "Current scheduling tool", options: [
          { value: "", label: "Choose a tool (optional)" },
          { value: "board", label: "Whiteboard" },
          { value: "calendar", label: "Shared calendar" }
        ]}
      ]},
      { title: "Calendar handoff", showWhen: {name: "schedule", equals: ["calendar"]}, fields: [
        { kind: "text", name: "platform", label: "Example calendar platform", required: true }
      ]}
    ]
  }
};

export function getProposal(slug: string): Proposal | null {
  return slug === example.slug ? example : null;
}

export function getAllSlugs() {
  return [example.slug];
}
