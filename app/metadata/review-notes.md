# App Review Notes / 앱 심사 노트

## Demo Account / 심사용 계정

심사용 계정 자격 증명은 저장소에 보관하지 않습니다. App Store Connect의 App Review Information에 승인된 보안 채널로 입력하세요.

- Email: App Store Connect에 보안 입력
- Password: App Store Connect에 보안 입력

## Basic App Flow / 앱 기본 사용 흐름

### 1. Sign In / 로그인
앱 실행 후 위 심사용 계정으로 로그인하세요.
Launch the app and sign in with the demo account above.

Apple 로그인을 확인하려면 로그인 화면의 `Apple로 계속하기`를 탭하고 시스템 인증 화면을 완료하세요.
To verify Sign in with Apple, tap `Continue with Apple` on the login screen and complete the system authorization sheet.

처음 로그인한 기기에서는 온보딩을 완료하고 연령 선택에서 `14세 이상`을 선택하세요. 추적 권한을 아직 선택하지 않은 iOS 기기에서는 App Tracking Transparency 요청이 먼저 표시되고, 그 다음 광고 동의 화면이 표시될 수 있습니다. 권한을 다시 확인해야 하면 설정의 개인정보 보호 및 보안 > 추적에서 북골라스 권한을 재설정한 뒤 앱을 다시 실행하세요. 추적을 허용하지 않아도 광고 없이 기본 독서 기능을 사용할 수 있습니다.
On a device signing in for the first time, finish onboarding and choose `14 or older` on the age-policy screen. On an iOS device where tracking permission has not been answered, the App Tracking Transparency request appears first; an ad-consent form may follow. To test the prompt again, reset Bookgolas under Settings > Privacy & Security > Tracking and relaunch the app. Core reading features remain available without ads if tracking is declined.

### 2. Add a Book / 책 추가
홈 화면의 + 버튼을 탭하여 책을 검색하고 추가하세요. "읽는 중", "완독", "읽고 싶음" 상태를 선택할 수 있습니다.
Tap the + button on the home screen to search and add a book. Choose a status: Currently Reading, Finished, or Want to Read.

### 3. Add Notes & Highlights / 노트 및 하이라이트 추가
책 상세 화면에서 노트와 하이라이트를 추가할 수 있습니다.
From the book detail screen, add notes and highlights.

### 4. AI Recall / AI Recall 사용
AI Recall 탭에서 질문을 입력하면 내 노트와 하이라이트에서 관련 내용을 검색합니다.
Go to the AI Recall tab and type a question. The AI searches through your notes and highlights for relevant content.

AI Recall 또는 맞춤 추천 등 OpenAI 기능을 처음 요청하면 이전 항목·국가·시점·방법·법적 수령자·연락처·목적·보유기간·거부 효과를 설명하는 선택 동의 화면이 표시됩니다. 동의하지 않아도 기본 독서 기록 기능을 계속 사용할 수 있습니다.
The first request for AI Recall, personalized recommendations, or another OpenAI feature shows an optional consent sheet covering transferred items, countries, timing, method, legal recipient, contact, purpose, retention, and refusal effect. Declining does not block basic reading-log features.

OCR을 처음 사용하면 미국 Google Cloud Vision으로 이전되는 책 페이지 이미지와 이전 세부사항을 별도로 안내하고 동의를 받습니다.
The first use of OCR separately discloses the transfer details for sending a book-page image to Google Cloud Vision in the United States and requests consent.

사용자는 마이페이지의 `AI 데이터 공유` 설정에서 Google Cloud Vision과 OpenAI 동의를 각각 철회할 수 있습니다. 동의 영수증은 계정 단위로 서버에 기록되며 철회 성공이 확인된 뒤 모든 기기에서 시작하는 새 전송이 차단됩니다. 이미 시작된 요청은 완료될 수 있습니다.
Users can independently withdraw Google Cloud Vision or OpenAI consent under `AI data sharing` in My Page. The receipt is stored server-side for the account. New transfers started on any device after withdrawal is confirmed are blocked; a request already underway may finish.

### 5. Reading Goals / 독서 목표
목표 탭에서 연간/월간 독서 목표를 설정하고 달성률을 확인하세요.
Set yearly/monthly reading goals in the Goals tab and track your progress.

### 6. Charts & Calendar / 차트 및 캘린더
차트 탭에서 독서 패턴을 시각적으로 확인할 수 있습니다.
View your reading patterns visually in the Charts tab.

### 7. Home Widget / 홈 위젯
홈 화면에 위젯을 추가하면 현재 읽고 있는 책과 진행률을 확인할 수 있습니다.
Add the home screen widget to see your current book and reading progress.

## Network Requirements / 네트워크 요구사항

AI Recall과 도서 검색 기능은 인터넷 연결이 필요합니다. 독서 기록 및 노트 작성은 오프라인에서도 가능하며, 연결 복구 시 동기화됩니다.

AI Recall and book search require an internet connection. Reading logs and notes can be created offline and will sync when connectivity is restored.

## Monetization / 수익화

현재 버전은 인앱 구매나 구독을 제공하지 않으며 AdMob 광고가 표시될 수 있습니다.

This version does not offer in-app purchases or subscriptions and may display AdMob ads.
