# <img align="center" width="52" height="40" src="https://raygun.com/images/logo/raygun-logo-og-transparent.png"/> Raygun for Shopify

[![Shopify theme app extensions](https://img.shields.io/badge/Shopify-theme_app_extensions-7AB55C?logo=shopify&logoColor=white)](https://shopify.dev/docs/apps/build/online-store/theme-app-extensions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Crash Reporting and Real User Monitoring for Shopify storefronts, powered by [Raygun](https://raygun.com/).

## Table of Contents

1. [Overview](#-overview)
2. [Local Setup](#-local-setup)
3. [Validation and Releases](#-validation-and-releases)
4. [Storefront Testing](#-storefront-testing)
5. [Migration Responsibilities](#-migration-responsibilities)
6. [Documentation](#-documentation)
7. [Resources](#-resources)

## 📝 Overview

This repository contains two independent Shopify app projects:

| Project | Purpose | Theme extension |
| --- | --- | --- |
| [`crash-reporting/`](crash-reporting/) | Capture storefront JavaScript errors | `extensions/raygun-crash-reporting/` |
| [`real-user-monitoring/`](real-user-monitoring/) | Measure storefront sessions and performance | `extensions/raygun-rum/` |

Each app injects the Raygun JavaScript SDK into the storefront through a theme app embed. Its API key comes from `shop.metafields.raygun.apikey`, unless the merchant supplies an override in the embed settings. This is a **Raygun ingestion API key**, not a Shopify OAuth access token.

Shopify installation, OAuth, billing, webhooks and token storage are handled by the separate [Raygun web application](https://github.com/MindscapeHQ/raygun), not by this repository.

## 🚀 Local Setup

### Prerequisites

- [Node.js](https://nodejs.org/) 22.12.0 or newer.
- [Bun](https://bun.sh/) for installing the locked dependencies.
- Access to the Raygun Limited organization in the [Shopify Dev Dashboard](https://dev.shopify.com/).
- A development store and a Raygun application for Beta testing. A Basic development store is sufficient.

### 1. Install dependencies

Run these commands separately inside **each** app project:

```powershell
bun install --frozen-lockfile
bun run shopify version
```

The CLI is pinned in each project's `package.json`. Use that installed CLI rather than an unrelated global installation or an unpinned download.

### 2. Authenticate

```powershell
bun run shopify auth login
```

### 3. Select the environment explicitly

Always pass `--config beta` or `--config production`. Do not rely on the CLI's remembered default: the legacy `shopify.app.toml` files also point at production.

| Configuration | App | Raygun backend |
| --- | --- | --- |
| `beta` | Crash Reporting - Beta / RUM - Beta | `marketplace.beta.raygun.io` |
| `production` | Crash Reporting / Real User Monitoring | `marketplace.raygun.com` |

Crash Reporting Beta deliberately uses `extensions-beta/` to preserve its existing released behavior. Production uses `extensions/`, including its configurable Ignore Third-Party Errors setting. Do not synchronize these copies as part of an unrelated configuration release.

## 📦 Validation and Releases

Follow [How to release Shopify apps](docs/How%20to%20release%20Shopify%20apps.md): validate locally, stage with `--no-release`, inspect the changes, release Beta, then test. Production requires separate approval.

Use matching version numbers across environments, such as `1.2.0`; `--config` selects the environment. Each app is released independently. See [CHANGELOG.md](CHANGELOG.md) for planned changes and release records.

## ✅ Storefront Testing

Use [How to test Shopify apps](docs/How%20to%20test%20Shopify%20apps.md) for local checks, the Beta storefront checklist and troubleshooting. Test each app individually and both together on a controlled development store. A successful build does not prove telemetry delivery or backend token migration.

## 🔐 Migration Responsibilities

This repository owns storefront network declarations and embeds; the Raygun .NET backend owns Shopify offline-token exchange, refresh and migration status. See [Architecture and conventions](docs/Architecture%20and%20conventions.md) for ownership, API-key handling and environment-specific behavior.

## 📚 Documentation

The [docs index](docs/README.md) links the maintainer guides and explains how to keep them current. It follows a lightweight version of Raygun's documentation conventions, with plain Markdown, frontmatter and code references. No documentation server or Obsidian installation is required.

## 🔗 Resources

- [Raygun](https://raygun.com/) and [Raygun documentation](https://raygun.com/documentation/)
- [Shopify theme app extensions](https://shopify.dev/docs/apps/build/online-store/theme-app-extensions)
- [Shopify app configuration and network access](https://shopify.dev/docs/apps/build/cli-for-apps/app-configuration#network_access)
- [Declare storefront network access](https://shopify.dev/docs/apps/build/security/storefront/declare-network-access)
- [Migrate to expiring offline access tokens](https://shopify.dev/docs/apps/build/authentication-authorization/migrate-to-expiring-offline-access-tokens)

## License

[MIT](LICENSE).
