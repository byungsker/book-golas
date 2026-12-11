import unittest

from quality_scope import resolve_scope


class QualityScopeTest(unittest.TestCase):
    def assert_scope(self, scope, paths, web=(), mobile=False, backend=False, workflows=False):
        self.assertEqual(
            resolve_scope(scope, paths),
            {"web": list(web), "mobile": mobile, "backend": backend, "workflows": workflows},
        )

    def test_product_areas(self):
        cases = [
            (["apps/client/app/page.tsx"], {"web": ("client",)}),
            (["apps/admin/package.json"], {"web": ("admin",)}),
            (["packages/supabase/src/server.ts"], {"web": ("client", "admin")}),
            (["pnpm-lock.yaml"], {"web": ("client", "admin")}),
            (["app/lib/main.dart"], {"mobile": True}),
            (["app/android/app/build.gradle.kts"], {"mobile": True}),
            (["supabase/migrations/20261211000000_example.sql"], {"backend": True}),
            (["supabase/functions/_shared/consumer-contract.ts"], {"backend": True}),
            (["supabase/config.toml"], {"backend": True}),
            ([".github/workflows/ios-testflight.yml"], {"workflows": True}),
            ([".github/scripts/deploy-supabase.sh"], {"backend": True, "workflows": True}),
            (["docs/guides/example.md"], {}),
        ]
        for paths, expected in cases:
            with self.subTest(paths=paths):
                self.assert_scope("pull-request", paths, **expected)

    def test_combined_changes(self):
        self.assert_scope(
            "pull-request",
            ["app/ios/Runner.xcodeproj/project.pbxproj", "apps/admin/app/page.tsx", "supabase/config.toml"],
            web=("admin",),
            mobile=True,
            backend=True,
        )

    def test_workflow_scope_changes_check_each_area(self):
        for path in (".github/workflows/quality.yml", ".github/scripts/quality_scope.py"):
            with self.subTest(path=path):
                self.assert_scope("pull-request", [path], ("client", "admin"), True, True, True)

    def test_manual_scopes(self):
        cases = {
            "all": {"web": ("client", "admin"), "mobile": True, "backend": True, "workflows": True},
            "client": {"web": ("client",)},
            "client-release": {"web": ("client",)},
            "admin": {"web": ("admin",)},
            "mobile": {"mobile": True},
            "backend": {"backend": True},
            "workflows": {"workflows": True},
        }
        for scope, expected in cases.items():
            with self.subTest(scope=scope):
                self.assert_scope(scope, [], **expected)
