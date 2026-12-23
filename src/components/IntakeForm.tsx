"use client";

import { useState } from "react";
import { validateIntakeData } from "@/lib/validate-submission";
import type { IntakeField, IntakeForm as IntakeFormType } from "@/lib/types";

export default function IntakeForm({
  intake,
}: {
  intake: IntakeFormType;
}) {
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

  function setValue(name: string, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = validateIntakeData(intake, values);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setValues({});
    setError("");
    setComplete(true);
  }

  if (complete) {
    return <section role="status" className="glass-panel rounded-2xl p-8">
      <h2 className="text-xl font-semibold">Demo complete</h2>
      <p className="my-4">Your answers passed validation and were cleared. Nothing was sent or saved.</p>
      <button className="underline" onClick={() => setComplete(false)}>Try another example</button>
      <a className="ml-6 underline" href="/demo">Back to proposal</a>
    </section>;
  }

  return (
    <form autoComplete="off" onSubmit={handleSubmit} className="space-y-12">
      {intake.sections.map((section, i) => {
        const visible =
          !section.showWhen ||
          section.showWhen.equals.includes(values[section.showWhen.name] ?? "");
        if (!visible) return null;

        return (
          <div key={section.title}>
            {i > 0 && <div className="h-px bg-rule mb-12" />}
            <section>
              <h2 className="text-lg font-semibold tracking-tight mb-2">{section.title}</h2>
              {section.description && (
                <p className="text-foreground-dim text-sm mb-6 leading-relaxed">
                  {section.description}
                </p>
              )}
              {section.helpPanel && (
                <div className="glass-panel rounded-2xl p-6 mb-6 space-y-3 text-sm text-foreground-muted leading-relaxed">
                  {section.helpPanel.title && (
                    <p className="text-foreground font-medium text-xs uppercase tracking-[0.12em] mb-1">
                      {section.helpPanel.title}
                    </p>
                  )}
                  {section.helpPanel.steps.map((step, j) => (
                    <p key={j}>
                      <span className="text-accent font-mono text-xs">{j + 1}.</span> {step}
                    </p>
                  ))}
                </div>
              )}
              <div className="space-y-5">
                {section.fields.map((field) => (
                  <FieldRender
                    key={field.name}
                    field={field}
                    value={values[field.name] ?? ""}
                    onChange={(v) => setValue(field.name, v)}
                  />
                ))}
              </div>
            </section>
          </div>
        );
      })}

      <div className="pt-4 text-center">
        {error && <p role="alert" className="mb-4">{error}</p>}
        <button
          type="submit"
          aria-label="Finish demo"
          className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-foreground text-background font-medium text-sm uppercase tracking-[0.12em] transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Finish demo
        </button>
        <p className="text-foreground-dim text-xs mt-4">
          Local preview only. Nothing is submitted or stored.
        </p>
      </div>
    </form>
  );
}

function FieldRender({
  field,
  value,
  onChange,
}: {
  field: IntakeField;
  value: string;
  onChange: (v: string) => void;
}) {
  if (field.kind === "textarea") {
    return (
      <div>
        <label htmlFor={field.name} className="block text-sm font-medium mb-2">{field.label}</label>
        <textarea
          id={field.name}
          name={field.name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={field.rows ?? 3}
          placeholder={field.placeholder}
          className="w-full px-4 py-3 rounded-xl bg-background-secondary border border-rule text-foreground text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-accent resize-y placeholder:text-foreground-dim/50"
        />
      </div>
    );
  }

  if (field.kind === "select") {
    return (
      <div>
        <label htmlFor={field.name} className="block text-sm font-medium mb-2">{field.label}</label>
        {field.hint && (
          <p className="text-foreground-dim text-xs mb-2">{field.hint}</p>
        )}
        <select
          id={field.name}
          name={field.name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-11 px-4 rounded-xl bg-background-secondary border border-rule text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent appearance-none"
        >
          {field.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <div>
      <label htmlFor={field.name} className="block text-sm font-medium mb-2">
        {field.label}
        {field.required && <span className="text-accent ml-1">*</span>}
      </label>
      <input
        id={field.name}
        name={field.name}
        type={field.kind}
        required={field.required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder}
        className="w-full h-11 px-4 rounded-xl bg-background-secondary border border-rule text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent placeholder:text-foreground-dim/50"
      />
    </div>
  );
}
