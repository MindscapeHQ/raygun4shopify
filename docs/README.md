---
title: Raygun for Shopify documentation
type: guide
status: active
tags: [integrations, conventions]
related-code:
  - 'docs/**'
---

# Raygun for Shopify documentation

## TL;DR

- Start with the [repository README](../README.md) for installation and setup.
- Use the guides below for the implementation patterns, release process and verification steps.
- Record what shipped in [CHANGELOG.md](../CHANGELOG.md), not in these guides.

## Scope

These are maintainer docs for this repository. They do not replace merchant-facing Raygun documentation or describe the separate .NET backend implementation.

## Guides

| Guide | Use it when |
| --- | --- |
| [Architecture and conventions](Architecture%20and%20conventions.md) | Changing embeds, configuration or security-sensitive output |
| [How to release Shopify apps](How%20to%20release%20Shopify%20apps.md) | Choosing versions, staging changes and releasing Beta or production |
| [How to test Shopify apps](How%20to%20test%20Shopify%20apps.md) | Running local checks and verifying the complete storefront flow |

## Documentation conventions

This directory borrows Raygun's frontmatter, short summaries and code references, without its large domain-folder structure. Obsidian is optional; ordinary Markdown links work on GitHub too.

- Keep the root README as the entry point, app READMEs beside their projects and detailed guidance here. Link rather than duplicate procedures.
- Start each guide with the frontmatter above, a TL;DR and a Scope section. Use `related-code` paths relative to the repository root to show what the guide covers.
- Use sentence-case filenames and titles. Keep this directory flat until there is a real need for domain folders.
- Update the relevant guide when behavior or a process changes. Set `status: needs-review` if accuracy cannot yet be checked.
- Explain important constraints and their reasons. Do not turn one-off investigation notes into permanent rules.
- Keep credentials, access tokens, store passwords and customer data out of docs. Retire obsolete guidance instead of accumulating contradictory instructions.
