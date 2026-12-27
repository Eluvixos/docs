# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: security engineers and SOC teams reading EluvixOS, Eluvix Router, and Eluvix documentation.

## Product Purpose

Documentation for Eluvix (`docs.eluvix.com`). Product truth lives in `../PRODUCT.md` (`Eluvixos/eluvix.com`). This site is Read mode and is also packaged offline via `scripts/build-bundle.sh` and served by the appliance console at `/api/docs-bundle/`.

## Capabilities and Constraints

- Static Next.js 15 export (`output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`) hosted on GitHub Pages at `docs.eluvix.com`.
- Offline bundle script re-roots routes under `/docs/` and rewrites internal links; avoid absolute asset URLs that bypass `basePath`.
- Do not edit MDX guide content or `nav.yaml` order during identity refreshes.
