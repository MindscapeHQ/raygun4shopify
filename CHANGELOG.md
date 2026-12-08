# Changelog

Changes to the Shopify app configuration, storefront extensions and developer tooling are recorded here. Raygun backend changes are released separately from the `raygun` repository.

Shopify versions use `MAJOR.MINOR.PATCH` without environment suffixes. Release a version to Beta first, then use the same tested version number for production. The CLI's `--config` selects the environment. Version labels belong to each Shopify app independently; a shared label does not release both apps together. See the [release guide](docs/How%20to%20release%20Shopify%20apps.md#version-naming).

## Unreleased

No additional changes recorded after `1.2.1`.

## 1.2.1

### Release status

- **Raygun Crash Reporting, production:** released by the operator and independently verified active through Shopify. The original extension registration is retained, both allowed sources are configured, and live Liquid matches the corrected source. Exact release date was not recorded.
- Beta remains on `1.2.0`; this production-specific identity correction does not change the Liquid source. RUM remains on `1.2.0`.

### Fixed

- Correct the Crash Reporting production extension UID to `raygun-crash-reporting-extension`, matching the existing live registration. Beta retains its separate `raygun-crash-reporting` UID.
- The incorrect Crash Reporting production `1.2.0` draft remains unreleased and must not be released: it replaces the live extension instead of updating it. The corrected `1.2.1` updates the original registration.

## 1.2.0

### Release status

| App | Environment | Status | Release date |
| --- | --- | --- | --- |
| Raygun Crash Reporting - Beta | Beta | Released, operator-confirmed | 2026-12-07 |
| Raygun RUM - Beta | Beta | Released, operator-confirmed | 2026-12-07 |
| Raygun Crash Reporting | Production | Incorrect draft; do not release. Use `1.2.1` above | Not released |
| Raygun Real User Monitoring | Production | Released, independently verified active | Not recorded |

Both Beta apps installed successfully and callbacks completed, as confirmed by the operator. Live CR error delivery and full RUM telemetry validation remain unverified. Local regression tests and all four explicit-configuration builds passed before release; these do not establish successful telemetry delivery. The Raygun .NET backend is deployed separately.

The operator released Beta from the working tree before the source changes were committed. This entry and the accompanying source are captured together in version control; the statuses above describe Shopify releases, not production rollout or backend deployment.

### Fixed

- Safely encode Raygun ingestion API keys in Crash Reporting production, Crash Reporting Beta and RUM embeds. Quotes, backslashes and HTML script terminators remain data rather than breaking or injecting code.
- Preserve empty-string behavior for missing keys and existing override/metafield selection.
- Provide the empty locale directories expected by Shopify Theme Check.

### Added

- Explicit Beta and production configuration files for both apps, including storefront network declarations for `https://cdn.raygun.io` and `https://api.raygun.io`.
- A separate Crash Reporting Beta source directory to preserve its existing behavior during configuration releases.
- Local regression tests covering API-key encoding in all three templates, for both merchant overrides and metafield keys.
- Setup, release and storefront test documentation, with environment-selection safeguards.
- A lightweight `docs/` index and maintainer guides for architecture, release processes and testing, based on Raygun's documentation conventions.

### Changed

- Upgrade both apps' Shopify CLI dependency from 3.52.0 to 5.2.1, requiring Node.js 22.12.0 or newer.
- Remove the deprecated standalone `@shopify/app` dependency and add Bun lockfiles.

## Previous Beta release: `allowed-sources-beta-1`

- Released to **Raygun Crash Reporting - Beta** and **Raygun RUM - Beta** by the operator.
- Added the CDN and ingestion API origins to the apps' allowed network sources.
- Does **not** contain the API-key encoding fixes listed above.
- This historical Beta-only label was superseded by the numbered releases above; live telemetry validation remains outstanding.

Earlier dashboard versions predate this changelog; their history has not been reconstructed.
