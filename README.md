# aciregion4.org

Source for the ACI Region 4 website, starting with the **Region 4 Happy Birthday Rally 2027** (May 12–16, 2027, Seneca County Fairgrounds, Tiffin, Ohio). A small Jekyll site hosted free on GitHub Pages. GitHub builds it automatically, so there's nothing to install to edit it.

**Status (Dec 1, 2026):** aciregion4.org is registered to ACI Region 4 and currently shows a temporary "under construction" page (see `placeholder/`). This repo holds the real site, which goes live on aciregion4.org once Phase 1 is approved.

Planning documents, decisions and records live in the private repo `aciregion4/planning`, not here. This repo is public.

## What's here

```
index.html          Phase 1 home page (date, place, Register button)
_config.yml         Site settings
Gemfile             Pins GitHub Pages' Jekyll version for local test builds
deploy.sh           One command to publish updates
placeholder/        Temporary "under construction" page, served from a Cloudflare Worker
                    (aciregion4-placeholder) on aciregion4.org and www since Dec 1, 2026.
                    Remove the Worker's custom domains when the real site goes live.
```

## Content rules

- Use only the rally logo from the Region's shared Drive folder. No ACI club logos, no "Airstream" word or Airstream, Inc. references, until ACI approves in writing.
- No member personal information. Photos only with consent.
- Registration and payment stay on the official Cognito Forms registration; the site links to it.

## Publish or update

```bash
./deploy.sh
```

Commits and pushes changes; GitHub Pages rebuilds in about a minute. One-time prerequisite: GitHub CLI signed in (`brew install gh`, then `gh auth login`) as a member of the `aciregion4` organization.

Editing without a laptop: open the repo on github.com, edit a file in the browser, commit. Pages rebuilds on its own.

## Custom domain

aciregion4.org is verified for the `aciregion4` GitHub organization. At cutover, follow step 6 of the domain guide in `aciregion4/planning` (`docs/domain-procurement.md`). Don't add the `CNAME` file until then; it would point the domain away from the placeholder too early.

Do **not** add a `.nojekyll` file; the site relies on GitHub running Jekyll.
