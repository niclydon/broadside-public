# Broadside Public Showcase

## 2026-12-02 Anthropic SDK compatibility (public cut 0.5.18)

- Update the Anthropic SDK to 1.14.0 and remove the unsupported temperature
  option from the Anthropic request, callers, and tracing metadata.
- Add an offline SDK request regression test covering the supported payload,
  cached system prompt, forced tool choice, and structured result parsing.

## 2026-12-02 dependency repair (public cut 0.5.17)

- Upgrade the complete Tiptap family to 3.35.1 so its exact core and pm peer
  requirements resolve together during clean installs.
- Group future Tiptap version updates in Dependabot to keep the editor's
  React binding, starter kit, and extensions on compatible versions.

## 2026-11-19 dependency repair (public cut 0.5.16)

- Align every Tiptap package (React, starter kit, extensions, core, pm) at
  3.32.1. Their exact peer requirements prevented clean installs when one
  package was updated alone. Carries #23/#24's alignment.

## 2026-10-18 refresh (public cut 0.5.15)

- Added LICENSE (MIT).
- Added SNAPSHOT.md provenance and docs/what-changed-since-2026-08.md.
- README now dates the code snapshot (August 1, 2026) and links the
  provenance note. Code unchanged in this refresh; the private system is
  at 0.5.50 and the gap is documented rather than papered over.


This repository is a sanitized public showcase derived from a private working
system.

What changed for the public edition:

- Personal names, hostnames, domains, filesystem paths, and operator-specific
  deployment notes were removed or generalized.
- Private workspace adapters, planning notes, memory artifacts, and operational
  scripts were excluded.
- Demo defaults and example brands replace private production identities.
- The repo is intended for architecture review and code reading first, not
  production deployment.

If you want to publish a real fork, treat this repo as a starting point and
replace the demo brands, credentials, storage, and publishing integrations with
your own.
