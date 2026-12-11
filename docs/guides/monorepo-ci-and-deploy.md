# Bookgolas 모노레포 운영 가이드

모바일, 웹, Supabase를 한 저장소에서 관리한다. 공용 DB 계약이 바뀌면 영향을 받는 코드를 한 브랜치에서 검토할 수 있고, 실제 배포는 서비스별로 진행한다.

| 경로 | 책임 | 평소 CI | 배포 |
| --- | --- | --- | --- |
| `apps/client/` | 공개 랜딩, Consumer Web과 API | Client lint, 타입 검사, 단위 테스트, 빌드 | Vercel `book-golas` |
| `apps/admin/` | Admin Web과 API | Admin lint, 타입 검사, 단위 테스트, 빌드 | Vercel `book-golas-admin` |
| `packages/`, 루트 pnpm·Turbo 설정 | 두 웹 앱의 공용 UI·Supabase 패키지와 빌드 설정 | Client와 Admin 둘 다 검사 | 각 앱 배포에 포함 |
| `app/` | iOS와 Android가 공유하는 Flutter 앱 | Flutter analyze, 테스트 | `dev`의 앱 변경은 TestFlight 대상이다. `app/android/`만 바뀌면 iOS 빌드는 건너뛴다. App Store는 `main`에서 수동으로 실행한다. |
| `supabase/` | DB migration, Edge Functions와 테스트 | SQL 계약, 변경된 migration, Edge Functions 타입 검사 | DB나 함수 설정이 바뀌면 `dev`의 Supabase에 배포한다. Production은 `main`에서 수동으로 실행한다. |
| `.github/workflows/` | CI와 배포 정의 | actionlint | 각 서비스의 배포 조건을 따른다. |
| 루트 문서 | 사용법과 운영 기록 | 변경 경로만 확인 | 서비스 배포 조건은 각 호스팅 설정을 따른다. |

## 개발과 검사

1. `dev`에서 작업 브랜치를 만든다. 웹 변경은 작업 브랜치의 Preview에서 확인한다.
2. PR을 열면 `Quality Checks`가 변경 파일을 기준으로 검사한다. PR과 필수 CI check는 통합의 전제 조건이 아니다.
3. PR 없이 검사할 때는 GitHub Actions에서 `Quality Checks`를 수동 실행하고 영역을 고른다. `client-release`는 Consumer Web의 별도 점검으로, 의존성 감사와 Chromium·Firefox·WebKit 검사를 포함한다.

웹을 로컬에서 검사할 때는 저장소 루트에서 실행한다.

```bash
pnpm install --frozen-lockfile
pnpm exec turbo run lint typecheck test build --filter=@bookgolas/client
pnpm exec turbo run lint typecheck test build --filter=@bookgolas/admin
```

Next.js 빌드는 자기 앱과 공용 패키지를 기준으로 실행한다. Client 빌드에는 FSD import 경계 검사도 들어 있다. Vercel에서 변경 없는 앱의 배포를 생략할지는 각 Vercel 프로젝트 설정에서 관리한다.

## 환경별 배포

- Consumer Web과 Admin은 별도 Vercel 프로젝트다. 각 Vercel 프로젝트의 Root Directory는 각각 `apps/client`와 `apps/admin`을 기준으로 설정한다. 공용 패키지는 루트 workspace에서 가져온다. Preview는 Dev Supabase 환경변수를, 운영은 Production 변수를 사용한다.
- Supabase 배포는 `Supabase Deploy`가 담당한다. `dev`에서는 백엔드 파일 변경으로 자동 실행된다. 수동 Dev 실행에는 `source_sha`를 비워 둔다. Production은 현재 `main`의 커밋 SHA를 `source_sha`에 넣고 Production 환경에서 실행한다.
- iOS는 `iOS TestFlight Deploy`와 `iOS App Store Deploy`를 사용한다. App Store 업로드는 앱 출시 승인을 받은 뒤 `main`에서 수동으로 실행한다. Android 스토어 배포 자동화는 이 저장소에 없다.
- Production 배포나 데이터 변경은 명시적으로 승인된 범위에서 진행한다. 로컬에서 Production Supabase에 연결하거나 migration을 적용하지 않는다.

DB 계약을 바꿀 때는 이미 설치된 모바일 버전과 호환되도록 먼저 기능을 추가한다. Dev Supabase 배포를 확인한 뒤 새 앱이나 웹을 검증한다. 앱과 Supabase가 같은 커밋에 바뀌면 두 Dev 배포가 독립적으로 시작될 수 있으므로 새 앱이 즉시 새 DB 계약을 요구하는 경우에는 백엔드부터 통합한다.

## 복구

Web은 이전 정상 배포를 기준으로 복구한다. 모바일 릴리즈는 스토어 기준으로 별도 처리한다. DB와 Edge Functions는 앱 복구와 별도로 확인하며, 가능하면 호환 가능한 후속 migration 또는 함수 배포로 수정한다. 증거를 남길 기준은 [릴리즈·롤백 정책](release-and-rollback-policy.md)을 참고한다.
