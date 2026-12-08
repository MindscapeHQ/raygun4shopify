# Raygun Real User Monitoring for Shopify

Measure storefront sessions and performance with a Shopify theme app embed.

See the [repository guide](../README.md) for prerequisites, authentication, releases and the Beta test checklist. Run all CLI commands for this app from this directory, with an explicit `--config beta` or `--config production`.

## Source and configuration

Both `shopify.app.beta.toml` and `shopify.app.production.toml` use `extensions/raygun-rum/`. The app identities and backend URLs differ; selecting the correct configuration matters even though the extension source is shared.

## Embed settings

- **API Key:** optional override of `shop.metafields.raygun.apikey`. This is a Raygun ingestion key, not a Shopify access token.

Enable and save the embed in the theme editor, then test on the actual storefront. RUM is not enabled by this embed in design mode. With Crash Reporting also enabled, both embeds share a global SDK: verify the intended API-key routing rather than assuming each override is independent.

## Local validation

```powershell
bun install --frozen-lockfile
bun run shopify app build --config beta
bun run shopify app build --config production
```

These builds validate local source; they do not demonstrate successful telemetry delivery. Complete the [storefront checklist](../docs/How%20to%20test%20Shopify%20apps.md#storefront-checklist) after releasing to Beta.
