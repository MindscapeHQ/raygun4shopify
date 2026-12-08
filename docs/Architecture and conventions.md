---
title: Architecture and conventions
type: reference
status: active
tags: [integrations, conventions, auth]
related-code:
  - 'crash-reporting/**'
  - 'real-user-monitoring/**'
  - 'tests/embeds.test.js'
---

# Architecture and conventions

## TL;DR

- This repository owns Shopify app configuration and storefront theme embeds, not the OAuth backend.
- Preserve app and extension identities, environment-specific behavior and safe API-key encoding.
- Both embeds share one SDK and one selected Raygun ingestion key.

## Scope

This guide describes the current repository boundaries and implementation constraints. Use the [release guide](How%20to%20release%20Shopify%20apps.md) for deployment steps and the [testing guide](How%20to%20test%20Shopify%20apps.md) for verification.

## Ownership and data flow

```text
Shopify installation -> Raygun .NET backend -> OAuth, billing and token storage

Shopify storefront -> theme app embed -> Raygun JavaScript SDK -> ingestion API
```

The backend also supplies the store's `shop.metafields.raygun.apikey`. The embed uses a merchant-configured API-key override when present, otherwise this metafield.

| Responsibility | Owner |
| --- | --- |
| App manifests, network declarations and Liquid embeds | This repository |
| SDK implementation | [raygun4js](https://github.com/MindscapeHQ/raygun4js), loaded from the Raygun CDN |
| Installation, OAuth, billing, webhooks, offline-token refresh and migration status | [Raygun .NET backend](https://github.com/MindscapeHQ/raygun) |

The Raygun ingestion API key is not a Shopify OAuth token. Do not add client secrets, Shopify access tokens or refresh tokens to Liquid or this repository. The offline-token migration does not require rotating storefront ingestion keys.

## Projects and environments

Each app project owns its CLI package and Bun lockfile. The root package contains test-only dependencies, not a third Shopify app.

| Project | Beta source | Production source |
| --- | --- | --- |
| [Crash Reporting](../crash-reporting/README.md) | `extensions-beta/raygun-crash-reporting/` | `extensions/raygun-crash-reporting/` |
| [RUM](../real-user-monitoring/README.md) | `extensions/raygun-rum/` | `extensions/raygun-rum/` |

Both projects have `shopify.app.beta.toml` and `shopify.app.production.toml`. Beta connects to `marketplace.beta.raygun.io`; production connects to `marketplace.raygun.com`. Legacy `shopify.app.toml` files also target production, so always select a configuration explicitly.

Crash Reporting Beta preserves its older behavior of always ignoring third-party errors. Production has a configurable checkbox, enabled by default. The separate Beta copy avoids introducing that behavior change during a configuration release; the trade-off is maintaining and testing both copies. Do not synchronize them silently.

Preserve client IDs and extension UIDs. Regenerating identities risks creating a different extension rather than updating the installed one. Keep changes to webhook API versions, scopes and authentication separate from an allowlist-only release.

## Embed patterns

- The embeds initialize `window.rg4js` only when it is absent, loading one SDK even with both products enabled.
- The first initializer selects the API key. Separate CR/RUM overrides do not provide independent routing; verify both products reach the intended application.
- The embeds do not enable reporting in `request.design_mode`. Test on the actual storefront, not just in the theme editor.
- Render API keys as strings, then JSON-encode them and escape `<` for HTML script parsing. JSON quoting alone does not prevent a `</script>` breakout. The captured `\u003c` replacement is literal text, avoiding differences between Liquid engines' quoted-string escaping.
- Apply key-handling fixes to both branches (override and metafield) in all three Liquid templates. Keep the [regression suite](../tests/embeds.test.js) exercising rendered output rather than checking source text.

## Storefront network access

Both explicit environment configurations declare:

```toml
[network_access]
allowed_sources = ["https://cdn.raygun.io", "https://api.raygun.io"]
```

These are the SDK and ingestion origins. Backend marketplace URLs are not storefront telemetry sources. Recheck the declaration when the SDK or its endpoints change; do not add broad origins to hide a failed request.

See Shopify's [network-access configuration](https://shopify.dev/docs/apps/build/cli-for-apps/app-configuration#network_access) and [storefront declaration guide](https://shopify.dev/docs/apps/build/security/storefront/declare-network-access).
