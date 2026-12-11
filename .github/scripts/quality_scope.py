import argparse
import json
import subprocess


WEB_WORKSPACE_FILES = {
    ".node-version",
    ".npmrc",
    ".pnpmfile.cjs",
    ".pnpmfile.mjs",
    "package.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "turbo.json",
}
QUALITY_SCOPE_FILES = {".github/workflows/quality.yml", ".github/scripts/quality_scope.py"}


def changed_paths():
    result = subprocess.check_output(
        ["git", "diff", "--name-only", "--no-renames", "-z", "HEAD^1", "HEAD"]
    )
    return result.decode("utf-8", errors="surrogateescape").split("\0")


def resolve_scope(scope, paths):
    quality_changed = bool(QUALITY_SCOPE_FILES.intersection(paths))
    all_areas = scope == "all" or quality_changed
    shared_web_changed = any(
        path in WEB_WORKSPACE_FILES or path.startswith(("packages/", "patches/"))
        for path in paths
    )
    web = [
        app for app in ("client", "admin")
        if all_areas or scope == app or (app == "client" and scope == "client-release")
        or shared_web_changed or any(path.startswith(f"apps/{app}/") for path in paths)
    ]
    return {
        "web": web,
        "mobile": all_areas or scope == "mobile" or any(
            path == ".env.example" or path.startswith("app/") for path in paths
        ),
        "backend": all_areas or scope == "backend" or any(
            path in {"supabase/config.toml", "supabase/seed.sql", ".github/scripts/deploy-supabase.sh"}
            or path.startswith(("supabase/functions/", "supabase/migrations/", "supabase/seeds/", "supabase/tests/"))
            for path in paths
        ),
        "workflows": all_areas or scope == "workflows" or any(
            path.startswith((".github/workflows/", ".github/actions/"))
            or path in {
                ".github/scripts/deploy-supabase.sh",
                ".github/scripts/test_deploy_supabase.py",
                ".github/scripts/test_quality_scope.py",
            }
            for path in paths
        ),
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "scope", choices=("pull-request", "all", "client", "admin", "mobile", "backend", "workflows", "client-release")
    )
    scope = parser.parse_args().scope
    paths = changed_paths() if scope == "pull-request" else []
    for key, value in resolve_scope(scope, paths).items():
        print(f"{key}={json.dumps(value, separators=(',', ':'))}")
