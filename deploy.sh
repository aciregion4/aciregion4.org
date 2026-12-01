#!/usr/bin/env bash
# Publish the ACI Region 4 site to GitHub Pages under the Region's GitHub organization.
# Safe to re-run: creates the repo on first run, then just pushes updates.
set -euo pipefail

OWNER="aciregion4"          # Region 4 GitHub organization (create it first; officers as owners)
REPO="aciregion4.org"
cd "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "→ ACI Region 4 site deploy  ($OWNER/$REPO)"

command -v git >/dev/null || { echo "✗ git not found."; exit 1; }
if ! command -v gh >/dev/null; then
  echo "✗ GitHub CLI (gh) not found. Install with:  brew install gh   then  gh auth login"
  exit 1
fi
if ! gh auth status >/dev/null 2>&1; then
  echo "✗ gh is not signed in. Run:  gh auth login"
  exit 1
fi
if ! gh api "orgs/$OWNER" >/dev/null 2>&1; then
  echo "✗ GitHub organization '$OWNER' not found, or you're not a member."
  echo "  Create it at https://github.com/organizations/plan (free), add officers as owners, then re-run."
  exit 1
fi

git add -A
if git diff --cached --quiet 2>/dev/null; then
  echo "• Nothing new to commit."
else
  git commit -q -m "Update site ($(date +%Y-%m-%d))"
  echo "• Committed changes."
fi
git branch -M main

if gh repo view "$OWNER/$REPO" >/dev/null 2>&1; then
  git remote get-url origin >/dev/null 2>&1 || git remote add origin "git@github.com:$OWNER/$REPO.git"
  git push -u origin main
else
  gh repo create "$OWNER/$REPO" --public --source=. --remote=origin --push \
    --description "ACI Region 4 website: rallies, caravans and events"
fi

gh api --method POST "repos/$OWNER/$REPO/pages" \
  -f "source[branch]=main" -f "source[path]=/" >/dev/null 2>&1 \
  && echo "• GitHub Pages enabled." \
  || echo "• GitHub Pages already enabled (or enable it in Settings → Pages)."

echo ""
echo "✓ Done. Live in about a minute at https://$OWNER.github.io/$REPO/"
echo "  (and at https://aciregion4.org once the domain and CNAME are set)"
