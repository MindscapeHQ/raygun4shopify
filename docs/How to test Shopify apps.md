---
title: How to test Shopify apps
type: guide
status: active
tags: [testing, integrations]
related-code:
  - 'tests/embeds.test.js'
  - 'package.json'
  - 'crash-reporting/**'
  - 'real-user-monitoring/**'
---

# How to test Shopify apps

## TL;DR

- Run root regression tests and both apps' explicit-configuration builds.
- Verify the released Beta apps on an actual storefront, one at a time and then together.
- Passing local checks does not prove installation, backend token migration or telemetry delivery.

## Scope

This guide covers local embed checks and end-to-end Beta storefront verification. It does not replace the separate .NET backend's token-migration tests.

## Local checks

From the repository root:

```powershell
bun install --frozen-lockfile
bun run test
```

The suite renders all three templates with LiquidJS, parses the resulting HTML and executes the embedded JavaScript locally. It checks normal keys, quotes, backslashes, JavaScript injection and HTML script termination for both override and metafield sources. It does not run Shopify's own renderer or send real telemetry.

From **each** app project:

```powershell
bun install --frozen-lockfile
bun run shopify app build --config beta
bun run shopify app build --config production
```

Inspect Theme Check output, not only the exit code. Keep the empty `locales/` directories: Theme Check expects them even without translation files.

Do not use `shopify app dev` as a read-only check. It starts services and can update remote development configuration; use a development store and obtain approval first.

## Storefront checklist

Use a controlled, password-protected development store with no customer data. Use a Raygun test application and verify which environment receives the data. Test one app first, then the other, then both together. Follow the [release guide](How%20to%20release%20Shopify%20apps.md) to make the intended Beta version active before testing.

- [ ] Install the **Beta** app from the Dev Dashboard and verify Shopify redirects to `marketplace.beta.raygun.io`.
- [ ] Complete the Raygun connection flow. Confirm the intended Raygun test application is selected and no unexpected payment or production prompts appear.
- [ ] Enable its app embed in the theme editor and save the theme.
- [ ] Open the actual storefront outside the theme editor. These embeds do not enable reporting in Shopify design mode.
- [ ] Confirm the SDK loads from `https://cdn.raygun.io` and telemetry requests to `https://api.raygun.io` succeed.
- [ ] For Crash Reporting, send a deliberate test error and confirm it appears in the intended Raygun application. For RUM, navigate between pages and confirm the session appears.
- [ ] With both embeds enabled, verify both products reach the intended application. They share one global SDK and the first initializer selects its API key; different overrides do not provide independent routing.
- [ ] If Shopify's Network access testing preview is enabled, inspect the actual storefront's console and network requests for policy violations. Test without unrelated apps that could mask missing declarations.
- [ ] Record the app versions, environment, date and observed results with the release record. Do not record access tokens or store passwords.

For offline-token migration, also validate an existing legacy-token installation through the backend migration process. A fresh install on this store does not prove legacy-token exchange or refresh behavior.

## Troubleshooting

- **Shopify to Raygun connection fails:** confirm the app is Beta and inspect the backend installation flow. Embed encoding changes cannot fix a backend redirect failure.
- **No telemetry:** confirm the embed was saved, leave design mode, check network failures and verify the selected ingestion key. Crash Reporting Beta always ignores third-party errors; production exposes a checkbox for that setting.
- **Data reaches the wrong application:** check the shared SDK's first initializer and any existing theme integration. See [architecture and conventions](Architecture%20and%20conventions.md#embed-patterns).
- **Local tests pass but the storefront fails:** retain the failing browser/network evidence and investigate the live path. Local LiquidJS checks do not establish Shopify renderer, authentication or ingestion behavior.
