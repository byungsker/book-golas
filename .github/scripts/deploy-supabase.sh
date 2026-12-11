#!/usr/bin/env bash
set -euo pipefail

case "${1:-}" in
  dev)
    expected_project=reoiqefoymdsqzpbouxi
    expected_branch=refs/heads/dev
    legacy_versions=(20260419123526 20260419130933)
    ;;
  production)
    expected_project=enyxrgxixrnoazzgqyyd
    expected_branch=refs/heads/main
    legacy_versions=(20260419123544 20260419130941)
    if [[ "${GITHUB_EVENT_NAME:-}" != workflow_dispatch ]]; then
      echo "::error::Production backend deployment requires a manual workflow run."
      exit 1
    fi
    ;;
  *)
    echo "::error::Expected dev or production deployment target."
    exit 1
    ;;
esac

if [[ "${GITHUB_ACTIONS:-}" != true || "${GITHUB_REF:-}" != "$expected_branch" || "${SUPABASE_PROJECT_REF:-}" != "$expected_project" ]]; then
  echo "::error::Workflow branch and Supabase project must match the deployment target."
  exit 1
fi

: "${SUPABASE_ACCESS_TOKEN:?Missing Supabase access token}"
: "${REVENUECAT_WEBHOOK_AUTH_KEY:?Missing RevenueCat webhook secret}"

function_names=()
for entry in supabase/functions/*/index.ts; do
  [[ -f "$entry" ]] || continue
  directory="${entry%/index.ts}"
  function_names+=("${directory##*/}")
done
if (( ${#function_names[@]} == 0 )); then
  echo "::error::No Edge Function entrypoints found."
  exit 1
fi

supabase link --project-ref "$SUPABASE_PROJECT_REF"
migration_history=$(supabase migration list)
for version in "${legacy_versions[@]}"; do
  if grep -Eq "^[[:space:]]*[|][[:space:]]*$version[[:space:]]*[|]" <<< "$migration_history"; then
    supabase migration repair --status reverted "$version"
  fi
done

supabase db push --include-all --yes
supabase secrets set REVENUECAT_WEBHOOK_AUTH_KEY="$REVENUECAT_WEBHOOK_AUTH_KEY"
supabase functions deploy "${function_names[@]}" --project-ref "$SUPABASE_PROJECT_REF" --use-api
supabase migration list
