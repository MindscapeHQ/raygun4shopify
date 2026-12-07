---
title: How to release Shopify apps
type: runbook
status: active
tags: [deployment, operations, integrations]
related-code:
  - 'crash-reporting/shopify.app*.toml'
  - 'real-user-monitoring/shopify.app*.toml'
  - 'crash-reporting/**/shopify.extension.toml'
  - 'real-user-monitoring/**/shopify.extension.toml'
  - 'CHANGELOG.md'
---

# How to release Shopify apps

## TL;DR

- Release to Beta first; production requires successful testing and explicit approval.
- Use matching version numbers across environments. `--config` selects the app, not the version label.
- Stage with `--no-release`, inspect the result, then release explicitly. The operator runs these commands.

## Scope

This runbook covers Shopify app configuration and theme extensions. A Shopify release does not deploy the Raygun .NET backend. Coordinate backend fixes separately when testing the installation flow.

## Prerequisites

Complete [local setup](../README.md#-local-setup). Use the installed CLI in the app project, not an unpinned download. Run the [local checks](How%20to%20test%20Shopify%20apps.md#local-checks) before uploading.

## Version naming

- Use `MAJOR.MINOR.PATCH` without environment suffixes: `1.2.0` on Beta, then `1.2.0` on production after validation.
- Use a new patch version, such as `1.2.1`, when a fix changes the source. Test that new version on Beta and carry its number to production. Never reuse a label for different source in the same app.
- Increment the minor version for compatible features and the major version for breaking changes.
- Use matching labels for CR and RUM when they ship the same change set, but release each app separately.
- Shopify labels are independent of the private CLI-tooling package versions in `package.json`.

Check [CHANGELOG.md](../CHANGELOG.md) for the planned version and per-environment release state. The commands below use `1.2.0` as an example; replace it for later releases. Historical labels remain unchanged.

## 1. Select the app and environment

Run each command from `crash-reporting/` or `real-user-monitoring/`, repeating the process separately for each app.

Always pass `--config beta` or `--config production`. The legacy `shopify.app.toml` files also point at production; do not rely on the CLI's remembered default.

## 2. Stage an unreleased Beta version

```powershell
bun run shopify app deploy --config beta --no-release --version 1.2.0
```

This uploads a version to Shopify but does not change what installed stores use. Confirm the output names **Raygun Crash Reporting - Beta** or **Raygun RUM - Beta**. Inspect the staged version in the dashboard:

- Confirm backend URLs and redirect URLs target Beta.
- Check the intended network declarations and extension changes.
- Preserve existing extension registrations and UIDs. Include CLI-generated identity changes in source control.
- Stop on unexpected changes to scopes, webhooks, app identity or embed settings.

## 3. Release Beta and verify it

```powershell
bun run shopify app release --config beta --version 1.2.0
```

Review the prompt and confirm only the intended Beta app. Installed Beta stores now use this version; an unreleased version is not what they run.

Complete the [storefront checks](How%20to%20test%20Shopify%20apps.md#storefront-checklist), including both apps together. If the installation flow needs a backend fix, wait for that fix to reach Raygun Beta before treating the full flow as verified.

## 4. Release production only after approval

Repeat the build, unreleased deploy, configuration review and explicit release using `--config production` and the same tested version number. Do not proceed just because Beta uploaded successfully.

Review production-specific source and configuration too. Matching labels do not make Beta and production configurations identical, and Crash Reporting currently selects different source directories. Verify the intended production behavior rather than assuming the Beta check covers every difference.

## 5. Record the release

Record the exact version, app identity, environment, release date, verification result and source commit when available in [CHANGELOG.md](../CHANGELOG.md). Track each app/environment separately under the same version. Leave pending environments explicitly unreleased.

Deploying does not commit or push source code. Keep the source changes and generated extension identities in version control so another operator can reproduce the release.

## Troubleshooting

- **Theme Check logs errors but deploy reports success:** stop and resolve the errors. Missing `locales/` directories previously caused this; keep their tracked placeholders.
- **Wrong app or unexpected release diff:** cancel before confirmation. Recheck the working directory and explicit `--config`; do not use `--reset` blindly.
- **Beta test fails after release:** keep production unchanged. Fix and test under a new version number. If restoring a previous version is necessary, review the exact app/version and obtain release approval first.
- **A dashboard warning remains:** inspect the active version's configuration. A warning alone does not establish that the release failed; banner-clearing delays have not been verified.
