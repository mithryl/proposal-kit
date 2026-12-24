# Proposal Kit

Proposal Kit is a Next.js template for taking a consulting project from proposal to kickoff. A single TypeScript file defines the scope, deliverables, payment milestones and questions for the client.

**Next.js · React · TypeScript**

![Dispatch board proposal for two pilot crews](assets/preview.png)

## Run locally

Use Node.js 24 or newer and npm.

```sh
npm ci
npm run dev
```

Open [the local app](http://127.0.0.1:3000). Run `npm test` for the checks and `npm run build` for a production build.

## Walk through the demo

A dispatch office wants to replace its whiteboard with a shared schedule for two field crews. The proposal lays out a three-week pilot. The kickoff form asks how the crews schedule jobs today.

1. Review the scope and milestones, then choose **Preview onboarding**.
2. Enter a crew nickname and select **Shared calendar**. The form asks which calendar the team uses.
3. Switch to **Whiteboard**. The calendar question disappears and is no longer required.
4. Choose **Finish demo**. The browser validates and clears the answers.

The example ends at validation. To collect responses, connect the form to your own submission service.

## Adapt the template

Start with [the dispatch proposal](src/lib/proposals.ts). Edit the project details and milestones, then define the questions under `intake.sections`. The [field types](src/lib/types.ts) describe the available inputs.

The calendar section appears only when the scheduling tool has the value `calendar`.

```ts
showWhen: { name: "schedule", equals: ["calendar"] }
```

The [validator](src/lib/validate-submission.ts) checks required fields in visible sections and rejects unexpected inputs. Run `npm test` after editing the example to check the branching logic and milestone totals.

## Reporting an issue

For a form issue, include the field, the sequence of choices and which questions you expected to see.

## License

[MIT](LICENSE) · Mithryl Labs. Third-party dependencies retain their own licenses.
