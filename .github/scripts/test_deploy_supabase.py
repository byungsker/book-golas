import os
from pathlib import Path
import subprocess
import tempfile
import unittest


SCRIPT = Path(__file__).resolve().with_name("deploy-supabase.sh")
ROOT = SCRIPT.parents[2]
DEV_PROJECT = "reoiqefoymdsqzpbouxi"
PRODUCTION_PROJECT = "enyxrgxixrnoazzgqyyd"


class DeploySupabaseTest(unittest.TestCase):
    def dry_run(self, target="dev", branch="dev", event="push", project=DEV_PROJECT, fail_push=False):
        with tempfile.TemporaryDirectory() as directory:
            cli = Path(directory) / "supabase"
            calls_file = Path(directory) / "calls"
            cli.write_text("""#!/usr/bin/env bash
set -eu
printf '%s\\n' "$*" >> "$MOCK_CALLS"
case "$1 $2" in
  'migration list')
    printf '%s\\n' '              | 20260419123526 | 2026-04-19 12:35:26'
    printf '%s\\n' '20260419130933 | 20260419130933 | 2026-04-19 13:09:33'
    ;;
  'db push')
    [[ "$FAIL_PUSH" != 1 ]]
    ;;
esac
""")
            cli.chmod(0o700)
            result = subprocess.run(
                ["bash", str(SCRIPT), target],
                cwd=ROOT,
                env={
                    "PATH": f'{directory}{os.pathsep}{os.environ["PATH"]}',
                    "MOCK_CALLS": str(calls_file),
                    "FAIL_PUSH": "1" if fail_push else "0",
                    "GITHUB_ACTIONS": "true",
                    "GITHUB_REF": f"refs/heads/{branch}",
                    "GITHUB_EVENT_NAME": event,
                    "SUPABASE_PROJECT_REF": project,
                    "SUPABASE_ACCESS_TOKEN": "fixture",
                    "REVENUECAT_WEBHOOK_AUTH_KEY": "fixture",
                },
                capture_output=True,
                text=True,
                timeout=10,
            )
            calls = calls_file.read_text().splitlines() if calls_file.exists() else []
            return result, calls

    def test_dev_reconciles_only_remote_legacy_row_before_deploy(self):
        result, calls = self.dry_run()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(calls[:4], [
            f"link --project-ref {DEV_PROJECT}",
            "migration list",
            "migration repair --status reverted 20260419123526",
            "db push --include-all --yes",
        ])
        self.assertEqual(calls[4], "secrets set REVENUECAT_WEBHOOK_AUTH_KEY=fixture")
        functions = sorted(entry.parent.name for entry in ROOT.glob("supabase/functions/*/index.ts"))
        self.assertEqual(calls[5].split(), [
            "functions", "deploy", *functions, "--project-ref", DEV_PROJECT, "--use-api",
        ])
        self.assertEqual(calls[6:], ["migration list"])

    def test_migration_failure_stops_before_secrets_and_functions(self):
        result, calls = self.dry_run(fail_push=True)
        self.assertNotEqual(result.returncode, 0)
        self.assertEqual(calls[-1], "db push --include-all --yes")

    def test_wrong_environment_never_calls_cli(self):
        for inputs in (
            {"branch": "main"},
            {"project": PRODUCTION_PROJECT},
            {"target": "production", "branch": "main", "project": PRODUCTION_PROJECT},
            {"target": "production", "event": "workflow_dispatch"},
        ):
            with self.subTest(inputs=inputs):
                result, calls = self.dry_run(**inputs)
                self.assertNotEqual(result.returncode, 0)
                self.assertEqual(calls, [])

    def test_manual_production_uses_only_production_project(self):
        result, calls = self.dry_run("production", "main", "workflow_dispatch", PRODUCTION_PROJECT)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(calls[0], f"link --project-ref {PRODUCTION_PROJECT}")
        self.assertIn(f"--project-ref {PRODUCTION_PROJECT} --use-api", calls[-2])
        self.assertFalse(any(call.startswith("migration repair") for call in calls))
