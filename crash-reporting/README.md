# Raygun Crash Reporting for Shopify

Capture storefront JavaScript errors with a Shopify theme app embed.

See the [repository guide](../README.md) for prerequisites, authentication, releases and the Beta test checklist. Run all CLI commands for this app from this directory, with an explicit `--config beta` or `--config production`.

## Source and configuration

| Environment | Manifest | Extension source |
| --- | --- | --- |
| Beta | `shopify.app.beta.toml` | `extensions-beta/raygun-crash-reporting/` |
| Production | `shopify.app.production.toml` | `extensions/raygun-crash-reporting/` |

Beta preserves its older released behavior: third-party errors are always ignored. Production exposes an **Ignore Third-Party Errors** checkbox, enabled by default. Keep this distinction during configuration-only releases.

## Embed settings

- **API Key:** optional override of `shop.metafields.raygun.apikey`. This is a Raygun ingestion key, not a Shopify access token.
- **Ignore Third-Party Errors:** production only. Disable when deliberately testing errors that would otherwise be filtered.

Enable and save the embed in the theme editor, then test on the actual storefront. Crash Reporting is not enabled by this embed in design mode.

## Local validation

```powershell
bun install --frozen-lockfile
bun run shopify app build --config beta
bun run shopify app build --config production
```

These builds validate local source; they do not demonstrate successful telemetry delivery. Complete the [storefront checklist](../docs/How%20to%20test%20Shopify%20apps.md#storefront-checklist) after releasing to Beta.
