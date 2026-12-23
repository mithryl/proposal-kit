export type Card = {
  title: string;
  body: string;
};

export type PaymentScheduleLine = {
  label: string;
  amount: number;
};

export type IntakeField =
  | { kind: "text"; name: string; label: string; required?: boolean; placeholder?: string }
  | { kind: "email"; name: string; label: string; required?: boolean; placeholder?: string }
  | { kind: "url"; name: string; label: string; required?: boolean; placeholder?: string }
  | { kind: "textarea"; name: string; label: string; rows?: number; placeholder?: string }
  | {
      kind: "select";
      name: string;
      label: string;
      hint?: string;
      options: { value: string; label: string }[];
    };

export type IntakeSection = {
  title: string;
  description?: string;
  helpPanel?: { title?: string; steps: string[] };
  fields: IntakeField[];
  showWhen?: { name: string; equals: string[] };
};

export type IntakeForm = {
  title: string;
  intro: string;
  sections: IntakeSection[];
};

export type Proposal = {
  slug: string;
  client: { name: string; preparedFor: string };
  preparedDate: string;
  preparedBy: { company: string };
  title: string;
  hero: { eyebrow: string };
  sections: {
    situation: string[];
    problems: Card[];
    solutionNarrative: string[];
    deliverables: Card[];
    deliverablesTagline?: string;
    scope?: string[];
    whyMithryl: Card[];
    timeline: string;
    requirements: string[];
    futurePhases: string[];
  };
  pricing: {
    total: number;
    flatFeeBlurb: string;
    anchor?: string;
    schedule: PaymentScheduleLine[];
    maintenance?: string;
    guarantee?: string;
  };
  intake?: IntakeForm;
};
