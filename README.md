# Proposal Kit

A working example of the handoff from a consulting proposal to a kickoff questionnaire. The included field-service scenario, schedule and figures are fictional.

**Next.js · React · TypeScript**

![A fictional dispatch board proposal for two pilot crews](assets/preview.png)

## Run locally

Use Node.js 24 or newer and npm.

```sh
npm ci
npm run dev
```

Open [the local app](http://127.0.0.1:3000). Run `npm test` for the checks and `npm run build` for a production build.

## Walk through the demo

1. Open the app and review the scope, deliverables and milestones.
2. Choose **Preview onboarding**. Enter a fictional crew nickname.
3. Select **Shared calendar** to reveal the required calendar field. Switch back to **Whiteboard** to hide it.
4. Choose **Finish demo** to validate and clear the form.

No email is sent. The demo has no submission endpoint, payment integration or database. It cannot create an agreement. Use sample data only.

## Adapt the example

Start with [the sample proposal](src/lib/proposals.ts) and [the field definitions](src/lib/types.ts). Conditional sections use `showWhen`. Tests check milestone totals, required fields and rejection of unexpected inputs. Keep actual client data and business terms outside public source control.

## Contributing

Please include reproducible steps and the browser version in issue reports. Use fictional examples and leave out contact details, credentials, private logs and local file paths.

## License

[MIT](LICENSE) · Mithryl Labs. Third-party dependencies retain their own licenses.
