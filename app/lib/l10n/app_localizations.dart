import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:intl/intl.dart' as intl;

import 'app_localizations_en.dart';
import 'app_localizations_ko.dart';

// ignore_for_file: type=lint

/// Callers can lookup localized strings with an instance of AppLocalizations
/// returned by `AppLocalizations.of(context)`.
///
/// Applications need to include `AppLocalizations.delegate()` in their app's
/// `localizationDelegates` list, and the locales they support in the app's
/// `supportedLocales` list. For example:
///
/// ```dart
/// import 'l10n/app_localizations.dart';
///
/// return MaterialApp(
///   localizationsDelegates: AppLocalizations.localizationsDelegates,
///   supportedLocales: AppLocalizations.supportedLocales,
///   home: MyApplicationHome(),
/// );
/// ```
///
/// ## Update pubspec.yaml
///
/// Please make sure to update your pubspec.yaml to include the following
/// packages:
///
/// ```yaml
/// dependencies:
///   # Internationalization support.
///   flutter_localizations:
///     sdk: flutter
///   intl: any # Use the pinned version from flutter_localizations
///
///   # Rest of dependencies
/// ```
///
/// ## iOS Applications
///
/// iOS applications define key application metadata, including supported
/// locales, in an Info.plist file that is built into the application bundle.
/// To configure the locales supported by your app, you’ll need to edit this
/// file.
///
/// First, open your project’s ios/Runner.xcworkspace Xcode workspace file.
/// Then, in the Project Navigator, open the Info.plist file under the Runner
/// project’s Runner folder.
///
/// Next, select the Information Property List item, select Add Item from the
/// Editor menu, then select Localizations from the pop-up menu.
///
/// Select and expand the newly-created Localizations item then, for each
/// locale your application supports, add a new item and select the locale
/// you wish to add from the pop-up menu in the Value field. This list should
/// be consistent with the languages listed in the AppLocalizations.supportedLocales
/// property.
abstract class AppLocalizations {
  AppLocalizations(String locale)
      : localeName = intl.Intl.canonicalizedLocale(locale.toString());

  final String localeName;

  static AppLocalizations of(BuildContext context) {
    return Localizations.of<AppLocalizations>(context, AppLocalizations)!;
  }

  static const LocalizationsDelegate<AppLocalizations> delegate =
      _AppLocalizationsDelegate();

  /// A list of this localizations delegate along with the default localizations
  /// delegates.
  ///
  /// Returns a list of localizations delegates containing this delegate along with
  /// GlobalMaterialLocalizations.delegate, GlobalCupertinoLocalizations.delegate,
  /// and GlobalWidgetsLocalizations.delegate.
  ///
  /// Additional delegates can be added by appending to this list in
  /// MaterialApp. This list does not have to be used at all if a custom list
  /// of delegates is preferred or required.
  static const List<LocalizationsDelegate<dynamic>> localizationsDelegates =
      <LocalizationsDelegate<dynamic>>[
    delegate,
    GlobalMaterialLocalizations.delegate,
    GlobalCupertinoLocalizations.delegate,
    GlobalWidgetsLocalizations.delegate,
  ];

  /// A list of this localizations delegate's supported locales.
  static const List<Locale> supportedLocales = <Locale>[
    Locale('en'),
    Locale('ko'),
  ];

  /// App title
  ///
  /// In ko, this message translates to:
  /// **'북골라스'**
  String get appTitle;

  /// Cancel button
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get commonCancel;

  /// Confirm button
  ///
  /// In ko, this message translates to:
  /// **'확인'**
  String get commonConfirm;

  /// Save button
  ///
  /// In ko, this message translates to:
  /// **'저장'**
  String get commonSave;

  /// Delete button
  ///
  /// In ko, this message translates to:
  /// **'삭제'**
  String get commonDelete;

  /// Change button
  ///
  /// In ko, this message translates to:
  /// **'변경'**
  String get commonChange;

  /// Complete button
  ///
  /// In ko, this message translates to:
  /// **'완료'**
  String get commonComplete;

  /// Close button
  ///
  /// In ko, this message translates to:
  /// **'닫기'**
  String get commonClose;

  /// Retry button
  ///
  /// In ko, this message translates to:
  /// **'다시 시도'**
  String get commonRetry;

  /// 요청한 책을 열 수 없을 때 표시하는 딥링크 복구 화면 제목
  ///
  /// In ko, this message translates to:
  /// **'책을 열 수 없습니다'**
  String get deepLinkBookUnavailableTitle;

  /// 누락되었거나 접근할 수 없는 책에 대한 딥링크 복구 안내
  ///
  /// In ko, this message translates to:
  /// **'요청한 책이 삭제되었거나 현재 계정에서 더 이상 볼 수 없습니다. 서재에서 책을 확인한 뒤 다시 시도해 주세요.'**
  String get deepLinkBookUnavailableDescription;

  /// 딥링크 복구 화면을 닫는 동작
  ///
  /// In ko, this message translates to:
  /// **'서재로 돌아가기'**
  String get deepLinkBookUnavailableAction;

  /// Next button
  ///
  /// In ko, this message translates to:
  /// **'다음'**
  String get commonNext;

  /// Skip button
  ///
  /// In ko, this message translates to:
  /// **'건너뛰기'**
  String get commonSkip;

  /// Start button
  ///
  /// In ko, this message translates to:
  /// **'시작하기'**
  String get commonStart;

  /// Home navigation
  ///
  /// In ko, this message translates to:
  /// **'홈'**
  String get navHome;

  /// Library navigation
  ///
  /// In ko, this message translates to:
  /// **'서재'**
  String get navLibrary;

  /// Stats navigation
  ///
  /// In ko, this message translates to:
  /// **'통계'**
  String get navStats;

  /// Calendar navigation
  ///
  /// In ko, this message translates to:
  /// **'캘린더'**
  String get navCalendar;

  /// Search button in the bottom navigation
  ///
  /// In ko, this message translates to:
  /// **'검색'**
  String get navSearch;

  /// 큰 접근성 글자에서 사용하는 홈 하단 탐색 축약 라벨
  ///
  /// In ko, this message translates to:
  /// **'홈'**
  String get navHomeCompact;

  /// 큰 접근성 글자에서 사용하는 서재 하단 탐색 축약 라벨
  ///
  /// In ko, this message translates to:
  /// **'서재'**
  String get navLibraryCompact;

  /// 큰 접근성 글자에서 사용하는 통계 하단 탐색 축약 라벨
  ///
  /// In ko, this message translates to:
  /// **'통계'**
  String get navStatsCompact;

  /// 큰 접근성 글자에서 사용하는 캘린더 하단 탐색 축약 라벨
  ///
  /// In ko, this message translates to:
  /// **'달력'**
  String get navCalendarCompact;

  /// Accessibility hint for the bottom navigation search button
  ///
  /// In ko, this message translates to:
  /// **'탭하여 검색하고 길게 눌러 검색 방식을 선택합니다.'**
  String get navSearchHint;

  /// Book count with unit
  ///
  /// In ko, this message translates to:
  /// **'{count}권'**
  String booksCount(int count);

  /// Day count with unit
  ///
  /// In ko, this message translates to:
  /// **'{count}일'**
  String daysCount(int count);

  /// Page count with unit
  ///
  /// In ko, this message translates to:
  /// **'{count}페이지'**
  String pagesCount(int count);

  /// Monday short
  ///
  /// In ko, this message translates to:
  /// **'월'**
  String get weekdayMon;

  /// Tuesday short
  ///
  /// In ko, this message translates to:
  /// **'화'**
  String get weekdayTue;

  /// Wednesday short
  ///
  /// In ko, this message translates to:
  /// **'수'**
  String get weekdayWed;

  /// Thursday short
  ///
  /// In ko, this message translates to:
  /// **'목'**
  String get weekdayThu;

  /// Friday short
  ///
  /// In ko, this message translates to:
  /// **'금'**
  String get weekdayFri;

  /// Saturday short
  ///
  /// In ko, this message translates to:
  /// **'토'**
  String get weekdaySat;

  /// Sunday short
  ///
  /// In ko, this message translates to:
  /// **'일'**
  String get weekdaySun;

  /// AM
  ///
  /// In ko, this message translates to:
  /// **'오전'**
  String get timeAm;

  /// PM
  ///
  /// In ko, this message translates to:
  /// **'오후'**
  String get timePm;

  /// Year unit
  ///
  /// In ko, this message translates to:
  /// **'년'**
  String get unitYear;

  /// Month unit
  ///
  /// In ko, this message translates to:
  /// **'월'**
  String get unitMonth;

  /// Day unit
  ///
  /// In ko, this message translates to:
  /// **'일'**
  String get unitDay;

  /// Hour unit
  ///
  /// In ko, this message translates to:
  /// **'시'**
  String get unitHour;

  /// Minute unit
  ///
  /// In ko, this message translates to:
  /// **'분'**
  String get unitMinute;

  /// Second unit
  ///
  /// In ko, this message translates to:
  /// **'초'**
  String get unitSecond;

  /// Reading complete message with duration
  ///
  /// In ko, this message translates to:
  /// **'{hours, plural, =0{{minutes}분 {seconds}초 독서 완료!} other{{hours}시간 {minutes}분 독서 완료!}}'**
  String readingComplete(int hours, int minutes, int seconds);

  /// Timer stop confirmation title
  ///
  /// In ko, this message translates to:
  /// **'독서를 종료하시겠어요?'**
  String get timerStopConfirmTitle;

  /// Timer stop confirmation message with duration
  ///
  /// In ko, this message translates to:
  /// **'지금까지 {duration} 동안 독서하셨습니다.'**
  String timerStopConfirmMessage(String duration);

  /// Continue reading button
  ///
  /// In ko, this message translates to:
  /// **'계속하기'**
  String get timerContinueButton;

  /// Stop reading button
  ///
  /// In ko, this message translates to:
  /// **'종료하기'**
  String get timerStopButton;

  /// Page input placeholder
  ///
  /// In ko, this message translates to:
  /// **'페이지 번호'**
  String get pageInputHint;

  /// Page update success message
  ///
  /// In ko, this message translates to:
  /// **'{page} 페이지로 업데이트되었습니다'**
  String pageUpdateSuccess(int page);

  /// Page update failed message
  ///
  /// In ko, this message translates to:
  /// **'페이지 업데이트에 실패했습니다'**
  String get pageUpdateFailed;

  /// Skip page update button
  ///
  /// In ko, this message translates to:
  /// **'나중에 하기'**
  String get pageUpdateLater;

  /// Reading status
  ///
  /// In ko, this message translates to:
  /// **'독서 중'**
  String get statusReading;

  /// Planned to read status
  ///
  /// In ko, this message translates to:
  /// **'읽을 예정'**
  String get statusPlanned;

  /// Completed status
  ///
  /// In ko, this message translates to:
  /// **'완독'**
  String get statusCompleted;

  /// Reread status
  ///
  /// In ko, this message translates to:
  /// **'다시 읽을 책'**
  String get statusReread;

  /// Urgent priority
  ///
  /// In ko, this message translates to:
  /// **'긴급'**
  String get priorityUrgent;

  /// High priority
  ///
  /// In ko, this message translates to:
  /// **'높음'**
  String get priorityHigh;

  /// Medium priority
  ///
  /// In ko, this message translates to:
  /// **'보통'**
  String get priorityMedium;

  /// Low priority
  ///
  /// In ko, this message translates to:
  /// **'낮음'**
  String get priorityLow;

  /// Highlight content type
  ///
  /// In ko, this message translates to:
  /// **'하이라이트'**
  String get contentTypeHighlight;

  /// Memo type
  ///
  /// In ko, this message translates to:
  /// **'메모'**
  String get contentTypeMemo;

  /// Photo content type
  ///
  /// In ko, this message translates to:
  /// **'사진'**
  String get contentTypePhoto;

  /// Language setting label
  ///
  /// In ko, this message translates to:
  /// **'언어'**
  String get languageSettingLabel;

  /// Book list label on home screen
  ///
  /// In ko, this message translates to:
  /// **'독서 목록'**
  String get homeBookList;

  /// Reading tab in book list
  ///
  /// In ko, this message translates to:
  /// **'독서 중'**
  String get bookListTabReading;

  /// Planned tab in book list
  ///
  /// In ko, this message translates to:
  /// **'읽을 예정'**
  String get bookListTabPlanned;

  /// Completed tab in book list
  ///
  /// In ko, this message translates to:
  /// **'완독'**
  String get bookListTabCompleted;

  /// Reread tab in book list
  ///
  /// In ko, this message translates to:
  /// **'다시 읽을 책'**
  String get bookListTabReread;

  /// All tab in book list
  ///
  /// In ko, this message translates to:
  /// **'전체'**
  String get bookListTabAll;

  /// All filter in book list
  ///
  /// In ko, this message translates to:
  /// **'전체'**
  String get bookListFilterAll;

  /// Record tab in book detail
  ///
  /// In ko, this message translates to:
  /// **'기록'**
  String get bookDetailTabRecord;

  /// History tab in book detail
  ///
  /// In ko, this message translates to:
  /// **'히스토리'**
  String get bookDetailTabHistory;

  /// Review tab in book detail
  ///
  /// In ko, this message translates to:
  /// **'독후감'**
  String get bookDetailTabReview;

  /// Detail tab in book detail
  ///
  /// In ko, this message translates to:
  /// **'상세'**
  String get bookDetailTabDetail;

  /// Start date label in book detail
  ///
  /// In ko, this message translates to:
  /// **'시작일'**
  String get bookDetailStartDate;

  /// Target date label in book detail
  ///
  /// In ko, this message translates to:
  /// **'목표일'**
  String get bookDetailTargetDate;

  /// Accessible label for editing the target date
  ///
  /// In ko, this message translates to:
  /// **'목표일 수정'**
  String get bookDetailEditTargetDate;

  /// Review written status in book detail
  ///
  /// In ko, this message translates to:
  /// **'작성됨'**
  String get bookDetailReviewWritten;

  /// Review not written status in book detail
  ///
  /// In ko, this message translates to:
  /// **'아직 작성되지 않음'**
  String get bookDetailReviewNotWritten;

  /// Achieved legend in book detail
  ///
  /// In ko, this message translates to:
  /// **'달성'**
  String get bookDetailLegendAchieved;

  /// Missed legend in book detail
  ///
  /// In ko, this message translates to:
  /// **'미달성'**
  String get bookDetailLegendMissed;

  /// Scheduled legend in book detail
  ///
  /// In ko, this message translates to:
  /// **'예정'**
  String get bookDetailLegendScheduled;

  /// Later button in book detail
  ///
  /// In ko, this message translates to:
  /// **'나중에'**
  String get bookDetailLater;

  /// My library screen title
  ///
  /// In ko, this message translates to:
  /// **'나의 서재'**
  String get myLibraryTitle;

  /// Reading chart screen title
  ///
  /// In ko, this message translates to:
  /// **'나의 독서 상태'**
  String get chartTitle;

  /// Overview tab in reading chart
  ///
  /// In ko, this message translates to:
  /// **'개요'**
  String get chartTabOverview;

  /// Analysis tab in reading chart
  ///
  /// In ko, this message translates to:
  /// **'분석'**
  String get chartTabAnalysis;

  /// Activity tab in reading chart
  ///
  /// In ko, this message translates to:
  /// **'활동'**
  String get chartTabActivity;

  /// Daily period in reading chart
  ///
  /// In ko, this message translates to:
  /// **'일별'**
  String get chartPeriodDaily;

  /// Weekly period in reading chart
  ///
  /// In ko, this message translates to:
  /// **'주별'**
  String get chartPeriodWeekly;

  /// Monthly period in reading chart
  ///
  /// In ko, this message translates to:
  /// **'월별'**
  String get chartPeriodMonthly;

  /// Daily average in reading chart
  ///
  /// In ko, this message translates to:
  /// **'일평균'**
  String get chartDailyAverage;

  /// Increase/decrease in reading chart
  ///
  /// In ko, this message translates to:
  /// **'증감'**
  String get chartIncrease;

  /// Less in reading chart
  ///
  /// In ko, this message translates to:
  /// **'적음'**
  String get chartLess;

  /// More in reading chart
  ///
  /// In ko, this message translates to:
  /// **'많음'**
  String get chartMore;

  /// My page screen title
  ///
  /// In ko, this message translates to:
  /// **'마이페이지'**
  String get myPageTitle;

  /// Settings in my page
  ///
  /// In ko, this message translates to:
  /// **'설정'**
  String get myPageSettings;

  /// Change avatar in my page
  ///
  /// In ko, this message translates to:
  /// **'변경'**
  String get myPageChangeAvatar;

  /// Logout in my page
  ///
  /// In ko, this message translates to:
  /// **'로그아웃'**
  String get myPageLogout;

  /// App name in login screen
  ///
  /// In ko, this message translates to:
  /// **'북골라스'**
  String get loginAppName;

  /// Email label in login screen
  ///
  /// In ko, this message translates to:
  /// **'이메일'**
  String get loginEmailLabel;

  /// Password label in login screen
  ///
  /// In ko, this message translates to:
  /// **'비밀번호'**
  String get loginPasswordLabel;

  /// Nickname label in login screen
  ///
  /// In ko, this message translates to:
  /// **'닉네임'**
  String get loginNicknameLabel;

  /// Or divider in login screen
  ///
  /// In ko, this message translates to:
  /// **'또는'**
  String get loginOrDivider;

  /// Login button in login screen
  ///
  /// In ko, this message translates to:
  /// **'로그인'**
  String get loginButton;

  /// Sign up button in login screen
  ///
  /// In ko, this message translates to:
  /// **'회원가입'**
  String get loginSignupButton;

  /// Description text for sign in mode
  ///
  /// In ko, this message translates to:
  /// **'오늘도 한 페이지,\n당신의 독서를 응원합니다'**
  String get loginDescriptionSignIn;

  /// Description text for sign up mode
  ///
  /// In ko, this message translates to:
  /// **'북골라스와 함께\n독서 습관을 시작해보세요'**
  String get loginDescriptionSignUp;

  /// Description text for forgot password mode
  ///
  /// In ko, this message translates to:
  /// **'가입하신 이메일로\n재설정 링크를 보내드립니다'**
  String get loginDescriptionForgotPassword;

  /// Email required validation message
  ///
  /// In ko, this message translates to:
  /// **'이메일을 입력해주세요'**
  String get loginEmailRequired;

  /// Email invalid validation message
  ///
  /// In ko, this message translates to:
  /// **'올바른 이메일 주소를 입력해주세요'**
  String get loginEmailInvalid;

  /// Password hint text
  ///
  /// In ko, this message translates to:
  /// **'6자 이상 입력해주세요'**
  String get loginPasswordHint;

  /// Password required validation message
  ///
  /// In ko, this message translates to:
  /// **'비밀번호를 입력해주세요'**
  String get loginPasswordRequired;

  /// Password minimum length validation message
  ///
  /// In ko, this message translates to:
  /// **'비밀번호는 6자 이상이어야 합니다'**
  String get loginPasswordMinLength;

  /// Nickname hint text
  ///
  /// In ko, this message translates to:
  /// **'앱에서 사용할 이름'**
  String get loginNicknameHint;

  /// Nickname required validation message
  ///
  /// In ko, this message translates to:
  /// **'닉네임을 입력해주세요'**
  String get loginNicknameRequired;

  /// Forgot password button text
  ///
  /// In ko, this message translates to:
  /// **'비밀번호를 잊으셨나요?'**
  String get loginForgotPasswordButton;

  /// Sign up prompt text
  ///
  /// In ko, this message translates to:
  /// **'계정이 없으신가요? 회원가입'**
  String get loginSignupPrompt;

  /// Sign in prompt text
  ///
  /// In ko, this message translates to:
  /// **'이미 계정이 있으신가요? 로그인'**
  String get loginSigninPrompt;

  /// Back to login button text
  ///
  /// In ko, this message translates to:
  /// **'로그인으로 돌아가기'**
  String get loginBackButton;

  /// Save email checkbox label
  ///
  /// In ko, this message translates to:
  /// **'이메일 저장'**
  String get loginSaveEmail;

  /// Reset password button text
  ///
  /// In ko, this message translates to:
  /// **'비밀번호 재설정 이메일 보내기'**
  String get loginResetPasswordButton;

  /// Sign up success message
  ///
  /// In ko, this message translates to:
  /// **'회원가입이 완료되었습니다. 이메일을 확인해주세요.'**
  String get loginSignupSuccess;

  /// Reset password success message
  ///
  /// In ko, this message translates to:
  /// **'비밀번호 재설정 이메일을 보냈습니다.'**
  String get loginResetPasswordSuccess;

  /// Unexpected error message
  ///
  /// In ko, this message translates to:
  /// **'예상치 못한 오류가 발생했습니다.'**
  String get loginUnexpectedError;

  /// Invalid credentials error message
  ///
  /// In ko, this message translates to:
  /// **'이메일 또는 비밀번호가 올바르지 않습니다.'**
  String get loginInvalidCredentials;

  /// Email not confirmed error message
  ///
  /// In ko, this message translates to:
  /// **'이메일 인증이 완료되지 않았습니다.'**
  String get loginEmailNotConfirmed;

  /// Email already registered error message
  ///
  /// In ko, this message translates to:
  /// **'이미 등록된 이메일입니다.'**
  String get loginEmailAlreadyRegistered;

  /// Password too short error message
  ///
  /// In ko, this message translates to:
  /// **'비밀번호는 6자 이상이어야 합니다.'**
  String get loginPasswordTooShort;

  /// Invalid credentials error
  ///
  /// In ko, this message translates to:
  /// **'이메일 또는 비밀번호가 올바르지 않습니다.'**
  String get loginErrorInvalidCredentials;

  /// Email not confirmed error
  ///
  /// In ko, this message translates to:
  /// **'이메일 인증이 완료되지 않았습니다.'**
  String get loginErrorEmailNotConfirmed;

  /// Email already registered error
  ///
  /// In ko, this message translates to:
  /// **'이미 등록된 이메일입니다.'**
  String get loginErrorEmailAlreadyRegistered;

  /// Password too short error
  ///
  /// In ko, this message translates to:
  /// **'비밀번호는 6자 이상이어야 합니다.'**
  String get loginErrorPasswordTooShort;

  /// Email input hint
  ///
  /// In ko, this message translates to:
  /// **'이메일을 입력하세요'**
  String get loginEmailHint;

  /// Forgot password link
  ///
  /// In ko, this message translates to:
  /// **'비밀번호를 잊으셨나요?'**
  String get loginForgotPassword;

  /// No account prompt
  ///
  /// In ko, this message translates to:
  /// **'계정이 없으신가요?'**
  String get loginNoAccount;

  /// Have account prompt
  ///
  /// In ko, this message translates to:
  /// **'이미 계정이 있으신가요?'**
  String get loginHaveAccount;

  /// Back to sign in button
  ///
  /// In ko, this message translates to:
  /// **'로그인으로 돌아가기'**
  String get loginBackToSignIn;

  /// Delete account button
  ///
  /// In ko, this message translates to:
  /// **'계정 삭제'**
  String get myPageDeleteAccount;

  /// Delete account error with error message
  ///
  /// In ko, this message translates to:
  /// **'계정 삭제에 실패했습니다: {error}'**
  String myPageDeleteAccountError(String error);

  /// Notification time setting with time
  ///
  /// In ko, this message translates to:
  /// **'{time}에 알림 설정됨'**
  String myPageNotificationTime(String time);

  /// Notification change failed
  ///
  /// In ko, this message translates to:
  /// **'알림 설정 변경에 실패했습니다'**
  String get myPageNotificationChangeFailed;

  /// Avatar changed message
  ///
  /// In ko, this message translates to:
  /// **'프로필 사진이 변경되었습니다'**
  String get myPageAvatarChanged;

  /// Avatar change failed with error message
  ///
  /// In ko, this message translates to:
  /// **'프로필 사진 변경에 실패했습니다: {error}'**
  String myPageAvatarChangeFailed(String error);

  /// Nickname input hint
  ///
  /// In ko, this message translates to:
  /// **'닉네임을 입력하세요'**
  String get myPageNicknameHint;

  /// Korean language
  ///
  /// In ko, this message translates to:
  /// **'한국어'**
  String get languageKorean;

  /// English language
  ///
  /// In ko, this message translates to:
  /// **'English'**
  String get languageEnglish;

  /// Language change confirmation title
  ///
  /// In ko, this message translates to:
  /// **'언어 변경'**
  String get languageChangeConfirmTitle;

  /// Language change confirmation message with language name
  ///
  /// In ko, this message translates to:
  /// **'{language}(으)로 언어를 변경하시겠습니까?'**
  String languageChangeConfirmMessage(String language);

  /// No notification label
  ///
  /// In ko, this message translates to:
  /// **'알림 없음'**
  String get myPageNoNotification;

  /// Notifications enabled label
  ///
  /// In ko, this message translates to:
  /// **'알림 활성화됨'**
  String get myPageNotificationEnabled;

  /// Book review screen title
  ///
  /// In ko, this message translates to:
  /// **'독후감'**
  String get reviewTitle;

  /// Save button in review screen
  ///
  /// In ko, this message translates to:
  /// **'저장'**
  String get reviewSave;

  /// Replace button in review screen
  ///
  /// In ko, this message translates to:
  /// **'대체하기'**
  String get reviewReplace;

  /// Exit button in review screen
  ///
  /// In ko, this message translates to:
  /// **'나가기'**
  String get reviewExit;

  /// Set start date in reading start screen
  ///
  /// In ko, this message translates to:
  /// **'시작일 지정'**
  String get readingStartSetDate;

  /// Undetermined in reading start screen
  ///
  /// In ko, this message translates to:
  /// **'미정'**
  String get readingStartUndetermined;

  /// Opacity in dialog
  ///
  /// In ko, this message translates to:
  /// **'투명도'**
  String get dialogOpacity;

  /// Thickness in dialog
  ///
  /// In ko, this message translates to:
  /// **'굵기'**
  String get dialogThickness;

  /// Take photo in dialog
  ///
  /// In ko, this message translates to:
  /// **'카메라로 촬영'**
  String get dialogTakePhoto;

  /// Replace image in dialog
  ///
  /// In ko, this message translates to:
  /// **'교체하기'**
  String get dialogReplaceImage;

  /// View full in dialog
  ///
  /// In ko, this message translates to:
  /// **'전체보기'**
  String get dialogViewFull;

  /// Copy in dialog
  ///
  /// In ko, this message translates to:
  /// **'복사하기'**
  String get dialogCopy;

  /// Edit in dialog
  ///
  /// In ko, this message translates to:
  /// **'수정하기'**
  String get dialogEdit;

  /// Saved in dialog
  ///
  /// In ko, this message translates to:
  /// **'저장되었습니다'**
  String get dialogSaved;

  /// Saving in dialog
  ///
  /// In ko, this message translates to:
  /// **'저장 중...'**
  String get dialogSaving;

  /// Upload in dialog
  ///
  /// In ko, this message translates to:
  /// **'업로드'**
  String get dialogUpload;

  /// Select in dialog
  ///
  /// In ko, this message translates to:
  /// **'선택'**
  String get dialogSelect;

  /// Apply in dialog
  ///
  /// In ko, this message translates to:
  /// **'적용하기'**
  String get dialogApply;

  /// Extract in dialog
  ///
  /// In ko, this message translates to:
  /// **'추출하기'**
  String get dialogExtract;

  /// Okay in dialog
  ///
  /// In ko, this message translates to:
  /// **'괜찮아요'**
  String get dialogOkay;

  /// Extract it in dialog
  ///
  /// In ko, this message translates to:
  /// **'추출할게요'**
  String get dialogExtractIt;

  /// Think about it in dialog
  ///
  /// In ko, this message translates to:
  /// **'고민해볼게요'**
  String get dialogThinkAboutIt;

  /// Novel genre
  ///
  /// In ko, this message translates to:
  /// **'소설'**
  String get genreNovel;

  /// Literature genre
  ///
  /// In ko, this message translates to:
  /// **'문학'**
  String get genreLiterature;

  /// Self-help genre
  ///
  /// In ko, this message translates to:
  /// **'자기계발'**
  String get genreSelfHelp;

  /// Business genre
  ///
  /// In ko, this message translates to:
  /// **'경제경영'**
  String get genreBusiness;

  /// Humanities genre
  ///
  /// In ko, this message translates to:
  /// **'인문학'**
  String get genreHumanities;

  /// Science genre
  ///
  /// In ko, this message translates to:
  /// **'과학'**
  String get genreScience;

  /// History genre
  ///
  /// In ko, this message translates to:
  /// **'역사'**
  String get genreHistory;

  /// Essay genre
  ///
  /// In ko, this message translates to:
  /// **'에세이'**
  String get genreEssay;

  /// Poetry genre
  ///
  /// In ko, this message translates to:
  /// **'시'**
  String get genrePoetry;

  /// Comic genre
  ///
  /// In ko, this message translates to:
  /// **'만화'**
  String get genreComic;

  /// Uncategorized genre
  ///
  /// In ko, this message translates to:
  /// **'미분류'**
  String get genreUncategorized;

  /// Initialization failed error
  ///
  /// In ko, this message translates to:
  /// **'초기화 중 오류가 발생했습니다'**
  String get errorInitFailed;

  /// Load failed error
  ///
  /// In ko, this message translates to:
  /// **'불러오기 실패'**
  String get errorLoadFailed;

  /// No records error
  ///
  /// In ko, this message translates to:
  /// **'기록이 없습니다'**
  String get errorNoRecords;

  /// App initialization loading message
  ///
  /// In ko, this message translates to:
  /// **'앱을 초기화하는 중...'**
  String get loadingInit;

  /// Message when no reading books available
  ///
  /// In ko, this message translates to:
  /// **'진행 중인 독서가 없습니다. 먼저 책을 등록해주세요.'**
  String get homeNoReadingBooks;

  /// Short message when no reading books available
  ///
  /// In ko, this message translates to:
  /// **'진행 중인 독서가 없습니다'**
  String get homeNoReadingBooksShort;

  /// Message when switched to all books view
  ///
  /// In ko, this message translates to:
  /// **'전체 독서 보기로 전환되었습니다.'**
  String get homeSwitchToAllBooks;

  /// Message when switched to reading detail view
  ///
  /// In ko, this message translates to:
  /// **'진행 중인 독서 보기로 전환되었습니다.'**
  String get homeSwitchToReadingDetail;

  /// Toggle button label for all books view
  ///
  /// In ko, this message translates to:
  /// **'전체 독서 보기'**
  String get homeToggleAllBooks;

  /// Toggle button label for reading only view
  ///
  /// In ko, this message translates to:
  /// **'진행 중인 독서만 보기'**
  String get homeToggleReadingOnly;

  /// Error message when book list fails to load
  ///
  /// In ko, this message translates to:
  /// **'데이터를 불러올 수 없습니다'**
  String get bookListErrorLoadFailed;

  /// Error message to check network connection
  ///
  /// In ko, this message translates to:
  /// **'네트워크 연결을 확인해주세요'**
  String get bookListErrorCheckNetwork;

  /// Empty state message for planned books
  ///
  /// In ko, this message translates to:
  /// **'읽을 예정인 책이 없습니다'**
  String get bookListEmptyPlanned;

  /// Empty state message for paused books
  ///
  /// In ko, this message translates to:
  /// **'잠시 쉬어가는 책이 없습니다'**
  String get bookListEmptyPaused;

  /// Empty state message for all books
  ///
  /// In ko, this message translates to:
  /// **'아직 시작한 독서가 없습니다'**
  String get bookListEmptyAll;

  /// Empty state placeholder for reading tab
  ///
  /// In ko, this message translates to:
  /// **'북골라스와 함께 독서 여정을 떠나볼까요?'**
  String get bookListEmptyReading;

  /// Button label for reading empty state action
  ///
  /// In ko, this message translates to:
  /// **'독서 여정 떠나기'**
  String get bookListReadingEmptyAction;

  /// Search mode dropdown - book search label
  ///
  /// In ko, this message translates to:
  /// **'도서 검색'**
  String get searchModeBookSearch;

  /// Search mode dropdown - AI record search label
  ///
  /// In ko, this message translates to:
  /// **'AI 기록 검색'**
  String get searchModeAiRecordSearch;

  /// Empty state message for completed books
  ///
  /// In ko, this message translates to:
  /// **'완독한 책이 없습니다'**
  String get bookListEmptyCompleted;

  /// Empty state message for a specific status
  ///
  /// In ko, this message translates to:
  /// **'{status} 책이 없습니다'**
  String bookListEmptyStatus(String status);

  /// Book detail screen title
  ///
  /// In ko, this message translates to:
  /// **'독서 상세'**
  String get bookDetailScreenTitle;

  /// Congratulations on finishing
  ///
  /// In ko, this message translates to:
  /// **'완독을 축하합니다!'**
  String get bookDetailCompletionCongrats;

  /// Prompt to write review after completion
  ///
  /// In ko, this message translates to:
  /// **'독서의 여운이 남아있을 때\n독후감을 작성해보시겠어요?'**
  String get bookDetailCompletionPrompt;

  /// Write review button
  ///
  /// In ko, this message translates to:
  /// **'독후감 쓰러가기'**
  String get bookDetailWriteReview;

  /// Edit review button
  ///
  /// In ko, this message translates to:
  /// **'독후감 수정하기'**
  String get bookDetailEditReview;

  /// Review description for new review
  ///
  /// In ko, this message translates to:
  /// **'책을 읽고 느낀 점을 기록해보세요'**
  String get bookDetailReviewDescription;

  /// Review description for existing review
  ///
  /// In ko, this message translates to:
  /// **'작성한 독후감을 다시 확인하고 수정해보세요'**
  String get bookDetailReviewEditDescription;

  /// Continue reading button
  ///
  /// In ko, this message translates to:
  /// **'새로운 독서 시작하기'**
  String get bookDetailContinueReading;

  /// Continue reading description
  ///
  /// In ko, this message translates to:
  /// **'이번에도 몰입해서 독서 목표를 달성해보아요!'**
  String get bookDetailContinueReadingDesc;

  /// Restart reading button
  ///
  /// In ko, this message translates to:
  /// **'이어서 독서하기'**
  String get bookDetailRestartReading;

  /// Planned start date label
  ///
  /// In ko, this message translates to:
  /// **'독서 시작 예정'**
  String get bookDetailPlannedStartDate;

  /// Start date undetermined
  ///
  /// In ko, this message translates to:
  /// **'시작일 미정'**
  String get bookDetailPlannedStartDateUndetermined;

  /// Plan updated message
  ///
  /// In ko, this message translates to:
  /// **'독서 계획이 수정되었습니다'**
  String get bookDetailPlanUpdated;

  /// Paused reading position
  ///
  /// In ko, this message translates to:
  /// **'중단 위치: {currentPage}p / {totalPages}p ({percentage}%)'**
  String bookDetailPausedPosition(
    int currentPage,
    int totalPages,
    int percentage,
  );

  /// Attempt start message
  ///
  /// In ko, this message translates to:
  /// **'{attemptNumber}번째 도전을 시작합니다'**
  String bookDetailAttemptStart(int attemptNumber);

  /// Attempt start with days left
  ///
  /// In ko, this message translates to:
  /// **'{attemptNumber}번째 도전 시작! D-{daysLeft}'**
  String bookDetailAttemptStartWithDays(int attemptNumber, int daysLeft);

  /// Attempt start encouragement
  ///
  /// In ko, this message translates to:
  /// **'{attemptNumber}번째 도전 시작! 화이팅!'**
  String bookDetailAttemptStartEncouragement(int attemptNumber);

  /// Goal achieved message
  ///
  /// In ko, this message translates to:
  /// **'목표 달성!'**
  String get bookDetailGoalAchieved;

  /// Pages read message with remaining
  ///
  /// In ko, this message translates to:
  /// **'+{pagesRead} 페이지! 오늘 목표까지 {pagesLeft}p 남음'**
  String bookDetailPagesRead(int pagesRead, int pagesLeft);

  /// Pages reached message
  ///
  /// In ko, this message translates to:
  /// **'+{pagesRead} 페이지! {currentPage}p 도달'**
  String bookDetailPagesReached(int pagesRead, int currentPage);

  /// Record saved message
  ///
  /// In ko, this message translates to:
  /// **'기록이 저장되었습니다'**
  String get bookDetailRecordSaved;

  /// Upload failed title
  ///
  /// In ko, this message translates to:
  /// **'업로드 실패'**
  String get bookDetailUploadFailed;

  /// Network error message in upload dialog
  ///
  /// In ko, this message translates to:
  /// **'네트워크 연결을 확인해주세요.\n연결이 안정적이면 다시 시도해주세요.'**
  String get bookDetailNetworkError;

  /// Upload error message
  ///
  /// In ko, this message translates to:
  /// **'기록을 저장하는 중 오류가 발생했습니다.\n업로드 버튼을 눌러 다시 시도해주세요.'**
  String get bookDetailUploadError;

  /// Image replaced message
  ///
  /// In ko, this message translates to:
  /// **'이미지가 교체되었습니다'**
  String get bookDetailImageReplaced;

  /// Delete reading confirmation title
  ///
  /// In ko, this message translates to:
  /// **'독서를 삭제하시겠습니까?'**
  String get bookDetailDeleteConfirmTitle;

  /// Delete reading confirmation message
  ///
  /// In ko, this message translates to:
  /// **'삭제된 독서 기록은 복구할 수 없습니다.'**
  String get bookDetailDeleteConfirmMessage;

  /// Reading deleted message
  ///
  /// In ko, this message translates to:
  /// **'독서가 삭제되었습니다'**
  String get bookDetailDeleteSuccess;

  /// Delete image confirmation title
  ///
  /// In ko, this message translates to:
  /// **'삭제하시겠습니까?'**
  String get bookDetailDeleteImageConfirmTitle;

  /// Delete image confirmation message
  ///
  /// In ko, this message translates to:
  /// **'이 항목을 삭제하면 복구할 수 없습니다.'**
  String get bookDetailDeleteImageConfirmMessage;

  /// Items deleted message
  ///
  /// In ko, this message translates to:
  /// **'{count}개 항목이 삭제되었습니다'**
  String bookDetailItemsDeleted(int count);

  /// Pause reading message
  ///
  /// In ko, this message translates to:
  /// **'독서를 잠시 쉬어갑니다. 언제든 다시 시작하세요!'**
  String get bookDetailPauseReadingMessage;

  /// New journey start message
  ///
  /// In ko, this message translates to:
  /// **'새로운 독서 여정을 시작합니다! 화이팅! 📚'**
  String get bookDetailNewJourneyStart;

  /// Note structure button
  ///
  /// In ko, this message translates to:
  /// **'노트 구조화'**
  String get bookDetailNoteStructure;

  /// Urgent priority label
  ///
  /// In ko, this message translates to:
  /// **'긴급'**
  String get bookDetailPriorityUrgent;

  /// High priority label
  ///
  /// In ko, this message translates to:
  /// **'높음'**
  String get bookDetailPriorityHigh;

  /// Medium priority label
  ///
  /// In ko, this message translates to:
  /// **'보통'**
  String get bookDetailPriorityMedium;

  /// Low priority label
  ///
  /// In ko, this message translates to:
  /// **'낮음'**
  String get bookDetailPriorityLow;

  /// Error message
  ///
  /// In ko, this message translates to:
  /// **'오류가 발생했습니다'**
  String get bookDetailError;

  /// Select month dialog title
  ///
  /// In ko, this message translates to:
  /// **'월 선택'**
  String get calendarMonthSelect;

  /// Cancel button in calendar
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get calendarCancel;

  /// Confirm button in calendar
  ///
  /// In ko, this message translates to:
  /// **'확인'**
  String get calendarConfirm;

  /// Pages read on a day
  ///
  /// In ko, this message translates to:
  /// **'{pages}페이지 읽음'**
  String calendarPagesRead(int pages);

  /// Completed badge in calendar
  ///
  /// In ko, this message translates to:
  /// **'완독'**
  String get calendarCompleted;

  /// Select month label
  ///
  /// In ko, this message translates to:
  /// **'월 선택'**
  String get calendarSelectMonth;

  /// All filter in calendar
  ///
  /// In ko, this message translates to:
  /// **'전체'**
  String get calendarFilterAll;

  /// Reading filter in calendar
  ///
  /// In ko, this message translates to:
  /// **'읽고 있는 책'**
  String get calendarFilterReading;

  /// Completed filter in calendar
  ///
  /// In ko, this message translates to:
  /// **'완독한 책'**
  String get calendarFilterCompleted;

  /// Error loading calendar data
  ///
  /// In ko, this message translates to:
  /// **'데이터를 불러오는데 실패했습니다'**
  String get calendarLoadError;

  /// Delete account dialog title
  ///
  /// In ko, this message translates to:
  /// **'계정 삭제'**
  String get myPageDeleteAccountTitle;

  /// Delete account confirmation message
  ///
  /// In ko, this message translates to:
  /// **'정말로 계정을 삭제하시겠습니까?\n\n이 작업은 되돌릴 수 없으며, 모든 데이터가 영구적으로 삭제됩니다.'**
  String get myPageDeleteAccountConfirm;

  /// Account deleted successfully message
  ///
  /// In ko, this message translates to:
  /// **'계정이 성공적으로 삭제되었습니다.'**
  String get myPageDeleteAccountSuccess;

  /// Account deletion failed message
  ///
  /// In ko, this message translates to:
  /// **'계정 삭제에 실패했습니다. 다시 시도해주세요.'**
  String get myPageDeleteAccountFailed;

  /// Error occurred message
  ///
  /// In ko, this message translates to:
  /// **'오류가 발생했습니다: {error}'**
  String myPageErrorOccurred(String error);

  /// Notification time setting title
  ///
  /// In ko, this message translates to:
  /// **'알림 시간 설정'**
  String get myPageNotificationTimeTitle;

  /// Dark mode setting
  ///
  /// In ko, this message translates to:
  /// **'다크 모드'**
  String get myPageDarkMode;

  /// Daily reading goal notification setting
  ///
  /// In ko, this message translates to:
  /// **'매일 독서 목표 알림'**
  String get myPageDailyReadingNotification;

  /// No notifications message
  ///
  /// In ko, this message translates to:
  /// **'알림을 받지 않습니다'**
  String get myPageNoNotifications;

  /// Notifications enabled message
  ///
  /// In ko, this message translates to:
  /// **'알림이 활성화되었습니다'**
  String get myPageNotificationsEnabled;

  /// Notifications disabled message
  ///
  /// In ko, this message translates to:
  /// **'알림이 비활성화되었습니다'**
  String get myPageNotificationsDisabled;

  /// Title for the notification permission recovery dialog
  ///
  /// In ko, this message translates to:
  /// **'설정에서 알림을 허용해 주세요'**
  String get myPageNotificationPermissionTitle;

  /// Notification permission recovery guidance
  ///
  /// In ko, this message translates to:
  /// **'기기 설정에서 북골라스 알림을 켠 뒤 다시 시도해 주세요.'**
  String get myPageNotificationPermissionDenied;

  /// Button that opens the device application settings
  ///
  /// In ko, this message translates to:
  /// **'설정 열기'**
  String get myPageOpenSettings;

  /// Notification enablement failed for a technical reason and explains how to retry
  ///
  /// In ko, this message translates to:
  /// **'알림을 켜지 못했어요. 이 안내를 닫은 뒤 스위치를 다시 켜 주세요.'**
  String get myPageNotificationPermissionRequestFailed;

  /// Notification settings change failed message
  ///
  /// In ko, this message translates to:
  /// **'알림 설정 변경에 실패했습니다'**
  String get myPageNotificationSettingsFailed;

  /// Test notification button
  ///
  /// In ko, this message translates to:
  /// **'테스트 알림 (30초 후)'**
  String get myPageTestNotification;

  /// Test notification scheduled message
  ///
  /// In ko, this message translates to:
  /// **'30초 후에 테스트 알림이 발송됩니다!'**
  String get myPageTestNotificationScheduled;

  /// No nickname message
  ///
  /// In ko, this message translates to:
  /// **'닉네임 없음'**
  String get myPageNoNickname;

  /// Enter nickname hint
  ///
  /// In ko, this message translates to:
  /// **'닉네임을 입력하세요'**
  String get myPageEnterNickname;

  /// Profile image changed message
  ///
  /// In ko, this message translates to:
  /// **'프로필 이미지가 변경되었습니다'**
  String get myPageProfileImageChanged;

  /// Profile image change failed message
  ///
  /// In ko, this message translates to:
  /// **'프로필 이미지 변경 실패: {error}'**
  String myPageProfileImageChangeFailed(String error);

  /// Korean language option
  ///
  /// In ko, this message translates to:
  /// **'한국어'**
  String get myPageLanguageKorean;

  /// English language option
  ///
  /// In ko, this message translates to:
  /// **'English'**
  String get myPageLanguageEnglish;

  /// Delete account button text
  ///
  /// In ko, this message translates to:
  /// **'계정 삭제'**
  String get myPageDeleteAccountButton;

  /// Notification time changed message
  ///
  /// In ko, this message translates to:
  /// **'알림 시간이 {time}으로 변경되었습니다'**
  String myPageNotificationTimeChanged(String time);

  /// Notification time change failed message
  ///
  /// In ko, this message translates to:
  /// **'알림 시간 변경에 실패했습니다'**
  String get myPageNotificationTimeChangeFailed;

  /// Daily reading notification subtitle with time
  ///
  /// In ko, this message translates to:
  /// **'매일 {time}에 알림'**
  String myPageDailyReadingNotificationSubtitle(String time);

  /// Draft loaded message in review screen
  ///
  /// In ko, this message translates to:
  /// **'임시 저장된 내용을 불러왔습니다.'**
  String get reviewDraftLoaded;

  /// Review copied message
  ///
  /// In ko, this message translates to:
  /// **'독후감이 복사되었습니다.'**
  String get reviewCopied;

  /// Book not found error in review screen
  ///
  /// In ko, this message translates to:
  /// **'책 정보를 찾을 수 없습니다.'**
  String get reviewBookNotFound;

  /// Save failed message in review screen
  ///
  /// In ko, this message translates to:
  /// **'저장에 실패했습니다. 다시 시도해주세요.'**
  String get reviewSaveFailed;

  /// Save error message in review screen
  ///
  /// In ko, this message translates to:
  /// **'저장 중 오류가 발생했습니다.'**
  String get reviewSaveError;

  /// Replace confirmation title in review screen
  ///
  /// In ko, this message translates to:
  /// **'현재 작성 중인 내용이 있습니다.\nAI 초안으로 대체하시겠습니까?'**
  String get reviewReplaceConfirmTitle;

  /// AI draft generated message
  ///
  /// In ko, this message translates to:
  /// **'AI 초안이 생성되었습니다. 자유롭게 수정해주세요!'**
  String get reviewAIDraftGenerated;

  /// AI draft generation failed message
  ///
  /// In ko, this message translates to:
  /// **'AI 초안 생성에 실패했습니다. 다시 시도해주세요.'**
  String get reviewAIDraftGenerateFailed;

  /// AI draft generation error message
  ///
  /// In ko, this message translates to:
  /// **'AI 초안 생성 중 오류가 발생했습니다.'**
  String get reviewAIDraftGenerateError;

  /// Save complete title in review screen
  ///
  /// In ko, this message translates to:
  /// **'독후감이 저장되었습니다!'**
  String get reviewSaveCompleteTitle;

  /// Save complete message in review screen
  ///
  /// In ko, this message translates to:
  /// **'저장한 독후감은 \'독후감\' 탭 또는\n\'나의 서재 > 독후감\'에서 확인할 수 있어요.'**
  String get reviewSaveCompleteMessage;

  /// Exit confirmation title in review screen
  ///
  /// In ko, this message translates to:
  /// **'작성 중단하고 나가시겠어요?'**
  String get reviewExitConfirmTitle;

  /// Exit confirmation subtitle in review screen
  ///
  /// In ko, this message translates to:
  /// **'작성 중이던 독후감은 임시 저장됩니다.'**
  String get reviewExitConfirmSubtitle;

  /// AI generating message in review screen
  ///
  /// In ko, this message translates to:
  /// **'AI가 초안을 작성하고 있어요...'**
  String get reviewAIGenerating;

  /// AI button label in review screen
  ///
  /// In ko, this message translates to:
  /// **'AI로 독후감 초안 작성하기'**
  String get reviewAIButtonLabel;

  /// Text field hint in review screen
  ///
  /// In ko, this message translates to:
  /// **'이 책을 읽고 느낀 점, 인상 깊었던 부분, 나에게 준 영감 등을 자유롭게 적어보세요.'**
  String get reviewTextFieldHint;

  /// Reading start screen title
  ///
  /// In ko, this message translates to:
  /// **'독서 시작하기'**
  String get readingStartTitle;

  /// Reading start screen subtitle
  ///
  /// In ko, this message translates to:
  /// **'독서를 시작할 책을 검색해보세요.'**
  String get readingStartSubtitle;

  /// No search results message
  ///
  /// In ko, this message translates to:
  /// **'검색 결과가 없습니다'**
  String get readingStartNoResults;

  /// Analyzing reading patterns message
  ///
  /// In ko, this message translates to:
  /// **'독서 패턴을 분석하고 있어요...'**
  String get readingStartAnalyzing;

  /// AI personalized recommendation section title
  ///
  /// In ko, this message translates to:
  /// **'AI 맞춤 추천'**
  String get readingStartAIRecommendation;

  /// AI recommendation description
  ///
  /// In ko, this message translates to:
  /// **'{userName}님의 독서 패턴을 분석하여 추천하는 책들이에요'**
  String readingStartAIRecommendationDesc(String userName);

  /// Title of the AI recommendation consent recovery card
  ///
  /// In ko, this message translates to:
  /// **'맞춤 도서 추천을 받아보세요'**
  String get readingStartAiRecommendationConsentTitle;

  /// Description of the AI recommendation consent recovery card
  ///
  /// In ko, this message translates to:
  /// **'독서 기록을 분석하기 전에 OpenAI 데이터 제공 내용을 확인해 주세요. 허용하기 전에는 아무 정보도 전송하지 않습니다.'**
  String get readingStartAiRecommendationConsentDescription;

  /// Button that opens OpenAI data sharing consent for recommendations
  ///
  /// In ko, this message translates to:
  /// **'데이터 제공 내용 확인'**
  String get readingStartAiRecommendationConsentAction;

  /// Search input hint text
  ///
  /// In ko, this message translates to:
  /// **'책 제목을 입력해주세요.'**
  String get readingStartSearchHint;

  /// Selection complete button text
  ///
  /// In ko, this message translates to:
  /// **'선택 완료'**
  String get readingStartSelectionComplete;

  /// Planned reading start date label
  ///
  /// In ko, this message translates to:
  /// **'독서 시작 예정일'**
  String get readingStartPlannedStartDate;

  /// Starting from today message
  ///
  /// In ko, this message translates to:
  /// **'오늘부터 시작합니다'**
  String get readingStartStartingToday;

  /// Target deadline label
  ///
  /// In ko, this message translates to:
  /// **'목표 마감일'**
  String get readingStartTargetDeadline;

  /// Note about changing target deadline
  ///
  /// In ko, this message translates to:
  /// **'독서 시작 후에도 목표일을 변경할 수 있습니다'**
  String get readingStartTargetDeadlineNote;

  /// Barcode scanner screen title
  ///
  /// In ko, this message translates to:
  /// **'ISBN 바코드 스캔'**
  String get barcodeScannerTitle;

  /// Instruction text for barcode scanning
  ///
  /// In ko, this message translates to:
  /// **'책 뒷면의 ISBN 바코드를 스캔해주세요'**
  String get barcodeScannerInstruction;

  /// Hint text to align barcode in frame
  ///
  /// In ko, this message translates to:
  /// **'바코드를 프레임 안에 맞춰주세요'**
  String get barcodeScannerFrameHint;

  /// Error message when camera permission is denied
  ///
  /// In ko, this message translates to:
  /// **'카메라 권한이 필요합니다\n설정에서 권한을 허용해주세요'**
  String get scannerErrorPermissionDenied;

  /// Error message when camera is initializing
  ///
  /// In ko, this message translates to:
  /// **'카메라를 초기화하는 중입니다'**
  String get scannerErrorInitializing;

  /// General camera error message
  ///
  /// In ko, this message translates to:
  /// **'카메라 오류가 발생했습니다\n다시 시도해주세요'**
  String get scannerErrorGeneral;

  /// Record tab label in book detail
  ///
  /// In ko, this message translates to:
  /// **'기록'**
  String get bookDetailTabRecordLabel;

  /// History tab label in book detail
  ///
  /// In ko, this message translates to:
  /// **'히스토리'**
  String get bookDetailTabHistoryLabel;

  /// Detail tab label in book detail
  ///
  /// In ko, this message translates to:
  /// **'상세'**
  String get bookDetailTabDetailLabel;

  /// Opacity label for highlight
  ///
  /// In ko, this message translates to:
  /// **'투명도'**
  String get highlightOpacity;

  /// Thickness label for highlight
  ///
  /// In ko, this message translates to:
  /// **'굵기'**
  String get highlightThickness;

  /// Today's goal setting title
  ///
  /// In ko, this message translates to:
  /// **'오늘의 분량 설정'**
  String get todayGoalSettingTitle;

  /// Start page label
  ///
  /// In ko, this message translates to:
  /// **'시작 페이지'**
  String get todayGoalStartPageLabel;

  /// Target page label
  ///
  /// In ko, this message translates to:
  /// **'목표 페이지'**
  String get todayGoalTargetPageLabel;

  /// Book completed status
  ///
  /// In ko, this message translates to:
  /// **'완독'**
  String get bookStatusCompleted;

  /// Book planned status
  ///
  /// In ko, this message translates to:
  /// **'읽을 예정'**
  String get bookStatusPlanned;

  /// Book reread status
  ///
  /// In ko, this message translates to:
  /// **'다시 읽을 책'**
  String get bookStatusReread;

  /// Book reading status
  ///
  /// In ko, this message translates to:
  /// **'독서 중'**
  String get bookStatusReading;

  /// Book completion congratulations
  ///
  /// In ko, this message translates to:
  /// **'완독을 축하합니다!'**
  String get bookCompletionCongrats;

  /// Book completion question
  ///
  /// In ko, this message translates to:
  /// **'이 책은 어땠나요?'**
  String get bookCompletionQuestion;

  /// One-line review placeholder
  ///
  /// In ko, this message translates to:
  /// **'한줄평 (선택사항)'**
  String get reviewOneLinePlaceholder;

  /// One-line review hint
  ///
  /// In ko, this message translates to:
  /// **'이 책을 한 마디로 표현하면...'**
  String get reviewOneLineHint;

  /// Later button in completion
  ///
  /// In ko, this message translates to:
  /// **'나중에'**
  String get bookCompletionLater;

  /// Done button in completion
  ///
  /// In ko, this message translates to:
  /// **'완료'**
  String get bookCompletionDone;

  /// Bad rating
  ///
  /// In ko, this message translates to:
  /// **'아쉬웠어요 😢'**
  String get ratingBad;

  /// Okay rating
  ///
  /// In ko, this message translates to:
  /// **'그저 그랬어요 😐'**
  String get ratingOkay;

  /// Good rating
  ///
  /// In ko, this message translates to:
  /// **'괜찮았어요 🙂'**
  String get ratingGood;

  /// Great rating
  ///
  /// In ko, this message translates to:
  /// **'재미있었어요! 😊'**
  String get ratingGreat;

  /// Excellent rating
  ///
  /// In ko, this message translates to:
  /// **'최고였어요! 🤩'**
  String get ratingExcellent;

  /// Record search
  ///
  /// In ko, this message translates to:
  /// **'기록 검색'**
  String get recordSearch;

  /// Page update
  ///
  /// In ko, this message translates to:
  /// **'페이지 업데이트'**
  String get pageUpdate;

  /// Day labels for week
  ///
  /// In ko, this message translates to:
  /// **'일,월,화,수,목,금,토'**
  String get dayLabels;

  /// Streak achieved message
  ///
  /// In ko, this message translates to:
  /// **'{streak}일 연속 달성!'**
  String streakAchieved(int streak);

  /// First record message
  ///
  /// In ko, this message translates to:
  /// **'오늘 첫 기록을 남겨보세요'**
  String get streakFirstRecord;

  /// Insufficient data for mindmap
  ///
  /// In ko, this message translates to:
  /// **'독서 기록이 부족합니다.\n최소 5개 이상의 하이라이트나 메모가 필요합니다.'**
  String get mindmapInsufficientData;

  /// Highlight badge
  ///
  /// In ko, this message translates to:
  /// **'하이라이트'**
  String get contentBadgeHighlight;

  /// Memo badge
  ///
  /// In ko, this message translates to:
  /// **'메모'**
  String get contentBadgeMemo;

  /// Photo OCR badge
  ///
  /// In ko, this message translates to:
  /// **'사진 OCR'**
  String get contentBadgeOCR;

  /// Start date label
  ///
  /// In ko, this message translates to:
  /// **'시작일'**
  String get readingScheduleStartDate;

  /// Target date label
  ///
  /// In ko, this message translates to:
  /// **'목표일'**
  String get readingScheduleTargetDate;

  /// Total days label
  ///
  /// In ko, this message translates to:
  /// **'({totalDays}일)'**
  String readingScheduleTotalDays(int totalDays);

  /// Attempt count
  ///
  /// In ko, this message translates to:
  /// **'{attemptCount}번째'**
  String readingScheduleAttempt(int attemptCount);

  /// Page update dialog title
  ///
  /// In ko, this message translates to:
  /// **'현재 페이지 업데이트'**
  String get pageUpdateDialogTitle;

  /// Page validation required
  ///
  /// In ko, this message translates to:
  /// **'숫자를 입력해주세요'**
  String get pageUpdateValidationRequired;

  /// Page validation non-negative
  ///
  /// In ko, this message translates to:
  /// **'0 이상의 페이지를 입력해주세요'**
  String get pageUpdateValidationNonNegative;

  /// Page validation exceeds total
  ///
  /// In ko, this message translates to:
  /// **'총 페이지({totalPages})를 초과할 수 없습니다'**
  String pageUpdateValidationExceedsTotal(int totalPages);

  /// Page validation less than current
  ///
  /// In ko, this message translates to:
  /// **'현재 페이지({currentPage}) 이하입니다'**
  String pageUpdateValidationLessThanCurrent(int currentPage);

  /// Current page label
  ///
  /// In ko, this message translates to:
  /// **'현재 {currentPage}p'**
  String pageUpdateCurrentPage(int currentPage);

  /// Total pages label
  ///
  /// In ko, this message translates to:
  /// **' / 총 {totalPages}p'**
  String pageUpdateTotalPages(int totalPages);

  /// New page number label
  ///
  /// In ko, this message translates to:
  /// **'새 페이지 번호'**
  String get pageUpdateNewPageLabel;

  /// Abbreviated page unit shown beside page number inputs
  ///
  /// In ko, this message translates to:
  /// **'p'**
  String get pageAbbreviation;

  /// Cancel button
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get pageUpdateCancel;

  /// Update button
  ///
  /// In ko, this message translates to:
  /// **'업데이트'**
  String get pageUpdateButton;

  /// Did not read button after timer - cancels timer session
  ///
  /// In ko, this message translates to:
  /// **'안읽었어요'**
  String get timerDidNotRead;

  /// Document scan option
  ///
  /// In ko, this message translates to:
  /// **'문서 스캔'**
  String get imageSourceDocumentScan;

  /// Document scan description
  ///
  /// In ko, this message translates to:
  /// **'문서를 자동으로 인식하고 왜곡을 보정해요'**
  String get imageSourceDocumentScanDesc;

  /// Auto correction option
  ///
  /// In ko, this message translates to:
  /// **'평탄화 및 자동 보정'**
  String get imageSourceAutoCorrection;

  /// Simulator camera error
  ///
  /// In ko, this message translates to:
  /// **'시뮬레이터에서는 카메라를 사용할 수 없습니다'**
  String get imageSourceSimulatorError;

  /// Take photo option
  ///
  /// In ko, this message translates to:
  /// **'카메라 촬영하기'**
  String get imageSourceTakePhoto;

  /// General photo option
  ///
  /// In ko, this message translates to:
  /// **'일반 촬영'**
  String get imageSourceGeneralPhoto;

  /// From library option
  ///
  /// In ko, this message translates to:
  /// **'라이브러리에서 가져오기'**
  String get imageSourceFromLibrary;

  /// Select saved image option
  ///
  /// In ko, this message translates to:
  /// **'저장된 이미지 선택'**
  String get imageSourceSelectSaved;

  /// Replace image title
  ///
  /// In ko, this message translates to:
  /// **'이미지 교체'**
  String get imageSourceReplaceTitle;

  /// Take photo title
  ///
  /// In ko, this message translates to:
  /// **'카메라로 촬영'**
  String get imageSourceCameraTitle;

  /// Camera option description
  ///
  /// In ko, this message translates to:
  /// **'사진을 찍어 텍스트를 바로 추출해요'**
  String get imageSourceCameraDesc;

  /// Select from gallery title
  ///
  /// In ko, this message translates to:
  /// **'라이브러리에서 선택'**
  String get imageSourceGalleryTitle;

  /// Gallery option description
  ///
  /// In ko, this message translates to:
  /// **'이미 저장된 이미지에서 텍스트를 추출해요'**
  String get imageSourceGalleryDesc;

  /// Replace image confirmation
  ///
  /// In ko, this message translates to:
  /// **'이미지를 교체하시겠습니까?'**
  String get imageSourceReplaceConfirmation;

  /// Replace image warning
  ///
  /// In ko, this message translates to:
  /// **'기존에 추출한 텍스트가 사라집니다.'**
  String get imageSourceReplaceWarning;

  /// Daily target dialog title
  ///
  /// In ko, this message translates to:
  /// **'일일 목표 페이지 변경'**
  String get dailyTargetDialogTitle;

  /// Expected schedule header
  ///
  /// In ko, this message translates to:
  /// **'예상 스케줄'**
  String get dailyTargetScheduleHeader;

  /// Pages per day label
  ///
  /// In ko, this message translates to:
  /// **'페이지/일'**
  String get dailyTargetPagesPerDay;

  /// Pages left label
  ///
  /// In ko, this message translates to:
  /// **'{pagesLeft}페이지'**
  String dailyTargetPagesLeft(int pagesLeft);

  /// Days left label
  ///
  /// In ko, this message translates to:
  /// **' 남았어요 · D-{daysLeft}'**
  String dailyTargetDaysLeft(int daysLeft);

  /// Change button
  ///
  /// In ko, this message translates to:
  /// **'변경'**
  String get dailyTargetChangeButton;

  /// Book info not found
  ///
  /// In ko, this message translates to:
  /// **'도서 정보를 찾을 수 없습니다'**
  String get dailyTargetNotFound;

  /// Daily target update success
  ///
  /// In ko, this message translates to:
  /// **'오늘 목표: {newDailyTarget}p로 변경되었습니다'**
  String dailyTargetUpdateSuccess(int newDailyTarget);

  /// Daily target update error
  ///
  /// In ko, this message translates to:
  /// **'목표 변경에 실패했습니다: {error}'**
  String dailyTargetUpdateError(String error);

  /// Edit planned book title
  ///
  /// In ko, this message translates to:
  /// **'독서 계획 수정'**
  String get editPlannedBookTitle;

  /// Planned start date label
  ///
  /// In ko, this message translates to:
  /// **'시작 예정일'**
  String get editPlannedBookStartDate;

  /// Cancel button
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get editPlannedBookCancel;

  /// Save button
  ///
  /// In ko, this message translates to:
  /// **'저장'**
  String get editPlannedBookSave;

  /// Update target date title
  ///
  /// In ko, this message translates to:
  /// **'목표일 변경'**
  String get updateTargetDateTitle;

  /// Attempt change message
  ///
  /// In ko, this message translates to:
  /// **'{nextAttemptCount}번째 도전으로 변경됩니다'**
  String updateTargetDateAttempt(int nextAttemptCount);

  /// Formatted date
  ///
  /// In ko, this message translates to:
  /// **'{year}년 {month}월 {day}일'**
  String updateTargetDateFormatted(int year, int month, int day);

  /// Cancel button
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get updateTargetDateCancel;

  /// Change button
  ///
  /// In ko, this message translates to:
  /// **'변경하기'**
  String get updateTargetDateButton;

  /// Related links section title
  ///
  /// In ko, this message translates to:
  /// **'관련 링크'**
  String get reviewLinkSectionTitle;

  /// View on Aladin title
  ///
  /// In ko, this message translates to:
  /// **'알라딘에서 보기'**
  String get reviewLinkAladinTitle;

  /// Book details subtitle
  ///
  /// In ko, this message translates to:
  /// **'도서 상세 정보'**
  String get reviewLinkAladinSubtitle;

  /// Open a book product page on YES24
  ///
  /// In ko, this message translates to:
  /// **'YES24에서 보기'**
  String get bookSearchViewOnYes24;

  /// Open a book page on Google Books
  ///
  /// In ko, this message translates to:
  /// **'Google Books에서 보기'**
  String get bookSearchViewOnGoogleBooks;

  /// View review button
  ///
  /// In ko, this message translates to:
  /// **'독후감 보기'**
  String get reviewLinkViewButton;

  /// Add review link button
  ///
  /// In ko, this message translates to:
  /// **'독후감 링크 추가'**
  String get reviewLinkAddButton;

  /// My written review description
  ///
  /// In ko, this message translates to:
  /// **'내가 작성한 독후감'**
  String get reviewLinkViewDescription;

  /// Add review link description
  ///
  /// In ko, this message translates to:
  /// **'블로그, 노션 등 독후감 링크를 추가하세요'**
  String get reviewLinkAddDescription;

  /// Review link dialog title
  ///
  /// In ko, this message translates to:
  /// **'독후감 링크'**
  String get reviewLinkDialogTitle;

  /// Review link dialog hint
  ///
  /// In ko, this message translates to:
  /// **'블로그, 노션, 브런치 등 독후감 링크를 입력하세요'**
  String get reviewLinkDialogHint;

  /// Invalid URL error
  ///
  /// In ko, this message translates to:
  /// **'올바른 URL을 입력해주세요'**
  String get reviewLinkInvalidUrl;

  /// Review URL label
  ///
  /// In ko, this message translates to:
  /// **'독후감 URL'**
  String get reviewLinkUrlLabel;

  /// Delete button
  ///
  /// In ko, this message translates to:
  /// **'삭제'**
  String get reviewLinkDeleteButton;

  /// Save button
  ///
  /// In ko, this message translates to:
  /// **'저장'**
  String get reviewLinkSaveButton;

  /// Editing content warning
  ///
  /// In ko, this message translates to:
  /// **'수정 중인 내용이 있습니다.'**
  String get existingImageEditingWarning;

  /// Discard changes button
  ///
  /// In ko, this message translates to:
  /// **'변경사항 무시'**
  String get existingImageDiscardChanges;

  /// Continue editing button
  ///
  /// In ko, this message translates to:
  /// **'이어서 하기'**
  String get existingImageContinueEditing;

  /// Exceeds total pages error
  ///
  /// In ko, this message translates to:
  /// **'총 페이지 수({totalPages})를 초과할 수 없습니다'**
  String existingImageExceedsTotal(int totalPages);

  /// Saved message
  ///
  /// In ko, this message translates to:
  /// **'저장되었습니다'**
  String get existingImageSaved;

  /// Close button
  ///
  /// In ko, this message translates to:
  /// **'닫기'**
  String get existingImageCloseButton;

  /// Cancel button
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get existingImageCancelButton;

  /// Page not set label
  ///
  /// In ko, this message translates to:
  /// **'페이지 미설정'**
  String get existingImagePageNotSet;

  /// Saving button
  ///
  /// In ko, this message translates to:
  /// **'저장 중...'**
  String get existingImageSavingButton;

  /// Save button
  ///
  /// In ko, this message translates to:
  /// **'저장'**
  String get existingImageSaveButton;

  /// Delete button
  ///
  /// In ko, this message translates to:
  /// **'삭제'**
  String get existingImageDeleteButton;

  /// Text input hint
  ///
  /// In ko, this message translates to:
  /// **'텍스트를 입력하세요...'**
  String get existingImageTextHint;

  /// Highlight count
  ///
  /// In ko, this message translates to:
  /// **'하이라이트 {count}'**
  String existingImageHighlightCount(int count);

  /// Highlight label
  ///
  /// In ko, this message translates to:
  /// **'하이라이트'**
  String get existingImageHighlightLabel;

  /// Extract text button
  ///
  /// In ko, this message translates to:
  /// **'텍스트 추출'**
  String get existingImageExtractText;

  /// Replace button
  ///
  /// In ko, this message translates to:
  /// **'교체하기'**
  String get existingImageReplaceButton;

  /// Record text label
  ///
  /// In ko, this message translates to:
  /// **'기록 문구'**
  String get existingImageRecordText;

  /// View all button
  ///
  /// In ko, this message translates to:
  /// **'전체보기'**
  String get existingImageViewAll;

  /// Text copied message
  ///
  /// In ko, this message translates to:
  /// **'텍스트가 복사되었습니다.'**
  String get existingImageCopyMessage;

  /// Copy button
  ///
  /// In ko, this message translates to:
  /// **'복사하기'**
  String get existingImageCopyButton;

  /// Edit button
  ///
  /// In ko, this message translates to:
  /// **'수정하기'**
  String get existingImageEditButton;

  /// Clear all button
  ///
  /// In ko, this message translates to:
  /// **'모두 지우기'**
  String get existingImageClearAllButton;

  /// No recorded text message
  ///
  /// In ko, this message translates to:
  /// **'기록된 문구가 없습니다.'**
  String get existingImageNoRecordedText;

  /// Credit warning
  ///
  /// In ko, this message translates to:
  /// **'소모된 크레딧은 복구되지 않습니다.'**
  String get addMemorablePageCreditWarning;

  /// Exceeds total pages error
  ///
  /// In ko, this message translates to:
  /// **'총 페이지 수({totalPages})를 초과할 수 없습니다'**
  String addMemorablePageExceedsTotal(int totalPages);

  /// Exceeds pages error
  ///
  /// In ko, this message translates to:
  /// **'전체 페이지 수를 초과할 수 없습니다.'**
  String get addMemorablePageExceedsError;

  /// Reset confirmation
  ///
  /// In ko, this message translates to:
  /// **'내용을 정말 초기화하시겠어요?'**
  String get addMemorablePageResetConfirm;

  /// Cancel button
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get addMemorablePageResetCancel;

  /// Reset button
  ///
  /// In ko, this message translates to:
  /// **'초기화'**
  String get addMemorablePageResetButton;

  /// Add record title
  ///
  /// In ko, this message translates to:
  /// **'기록 추가'**
  String get addMemorablePageTitle;

  /// Reset title
  ///
  /// In ko, this message translates to:
  /// **'초기화'**
  String get addMemorablePageResetTitle;

  /// Highlight count
  ///
  /// In ko, this message translates to:
  /// **'하이라이트 ({count})'**
  String addMemorablePageHighlightCount(int count);

  /// Highlight label
  ///
  /// In ko, this message translates to:
  /// **'하이라이트'**
  String get addMemorablePageHighlightLabel;

  /// Extract text button
  ///
  /// In ko, this message translates to:
  /// **'텍스트 추출'**
  String get addMemorablePageExtractText;

  /// Replace button
  ///
  /// In ko, this message translates to:
  /// **'교체하기'**
  String get addMemorablePageReplaceButton;

  /// Add image prompt
  ///
  /// In ko, this message translates to:
  /// **'터치하여 이미지 추가'**
  String get addMemorablePageAddImage;

  /// Optional label
  ///
  /// In ko, this message translates to:
  /// **'(선택사항)'**
  String get addMemorablePageOptional;

  /// Page count label
  ///
  /// In ko, this message translates to:
  /// **'페이지 수'**
  String get addMemorablePagePageCount;

  /// Text input hint
  ///
  /// In ko, this message translates to:
  /// **'인상 깊은 대목을 기록해보세요.'**
  String get addMemorablePageTextHint;

  /// Record text label
  ///
  /// In ko, this message translates to:
  /// **'기록 문구'**
  String get addMemorablePageRecordText;

  /// View all button
  ///
  /// In ko, this message translates to:
  /// **'전체보기'**
  String get addMemorablePageViewAll;

  /// Clear all button
  ///
  /// In ko, this message translates to:
  /// **'모두 지우기'**
  String get addMemorablePageClearAll;

  /// Upload button
  ///
  /// In ko, this message translates to:
  /// **'업로드'**
  String get addMemorablePageUploadButton;

  /// Uploading message
  ///
  /// In ko, this message translates to:
  /// **'업로드 중...'**
  String get addMemorablePageUploading;

  /// Pause reading title
  ///
  /// In ko, this message translates to:
  /// **'잠시 쉬어가기'**
  String get pauseReadingTitle;

  /// Pause reading message
  ///
  /// In ko, this message translates to:
  /// **'현재 진행률 {progress}% ({currentPage} / {totalPages} 페이지)에서\n독서를 잠시 중단합니다.'**
  String pauseReadingMessage(int progress, int currentPage, int totalPages);

  /// Pause reading encouragement
  ///
  /// In ko, this message translates to:
  /// **'언제든지 다시 시작할 수 있어요!'**
  String get pauseReadingEncouragement;

  /// Cancel button
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get pauseReadingCancel;

  /// Pause reading button
  ///
  /// In ko, this message translates to:
  /// **'잠시 쉬어가기'**
  String get pauseReadingButton;

  /// Reading management title
  ///
  /// In ko, this message translates to:
  /// **'독서 관리'**
  String get readingManagementTitle;

  /// Reading progress message
  ///
  /// In ko, this message translates to:
  /// **'현재 {progress}% 진행 중이에요 ({currentPage} / {totalPages} 페이지)'**
  String readingManagementProgress(
    int progress,
    int currentPage,
    int totalPages,
  );

  /// Pause label
  ///
  /// In ko, this message translates to:
  /// **'잠시 쉬어가기'**
  String get readingManagementPauseLabel;

  /// Pause description
  ///
  /// In ko, this message translates to:
  /// **'나중에 다시 읽을 수 있어요'**
  String get readingManagementPauseDesc;

  /// Delete label
  ///
  /// In ko, this message translates to:
  /// **'삭제하기'**
  String get readingManagementDeleteLabel;

  /// Delete description
  ///
  /// In ko, this message translates to:
  /// **'독서 기록이 삭제됩니다'**
  String get readingManagementDeleteDesc;

  /// Think about it button
  ///
  /// In ko, this message translates to:
  /// **'고민해볼게요'**
  String get readingManagementThinkAbout;

  /// No review message
  ///
  /// In ko, this message translates to:
  /// **'아직 독후감이 없습니다'**
  String get bookReviewTabNoReview;

  /// Review description
  ///
  /// In ko, this message translates to:
  /// **'책을 읽고 느낀 점을 기록해보세요'**
  String get bookReviewTabDescription;

  /// Write review button
  ///
  /// In ko, this message translates to:
  /// **'독후감 작성하기'**
  String get bookReviewTabWriteButton;

  /// My review label
  ///
  /// In ko, this message translates to:
  /// **'나의 독후감'**
  String get bookReviewTabMyReview;

  /// Edit review button
  ///
  /// In ko, this message translates to:
  /// **'독후감 수정하기'**
  String get bookReviewTabEditButton;

  /// Pages left label
  ///
  /// In ko, this message translates to:
  /// **'{pagesLeft}페이지'**
  String dashboardProgressPagesLeft(int pagesLeft);

  /// Remaining label
  ///
  /// In ko, this message translates to:
  /// **' 남았어요'**
  String get dashboardProgressRemaining;

  /// Daily target label
  ///
  /// In ko, this message translates to:
  /// **'오늘 목표: {dailyTarget}p'**
  String dashboardProgressDailyTarget(int dailyTarget);

  /// Goal achieved label
  ///
  /// In ko, this message translates to:
  /// **'목표 달성'**
  String get dashboardProgressAchieved;

  /// Reading management label
  ///
  /// In ko, this message translates to:
  /// **'독서 관리'**
  String get detailTabManagement;

  /// Management description
  ///
  /// In ko, this message translates to:
  /// **'쉬어가기, 삭제 등'**
  String get detailTabManagementDesc;

  /// Delete reading label
  ///
  /// In ko, this message translates to:
  /// **'독서 삭제'**
  String get detailTabDeleteReading;

  /// Review label
  ///
  /// In ko, this message translates to:
  /// **'독후감'**
  String get detailTabReview;

  /// Written status
  ///
  /// In ko, this message translates to:
  /// **'작성됨'**
  String get detailTabReviewWritten;

  /// Not written status
  ///
  /// In ko, this message translates to:
  /// **'아직 작성되지 않음'**
  String get detailTabReviewNotWritten;

  /// Review description
  ///
  /// In ko, this message translates to:
  /// **'책을 읽고 느낀 점을 기록해보세요'**
  String get detailTabReviewDescription;

  /// Reading schedule label
  ///
  /// In ko, this message translates to:
  /// **'독서 일정'**
  String get detailTabSchedule;

  /// Start date label
  ///
  /// In ko, this message translates to:
  /// **'시작일'**
  String get detailTabScheduleStartDate;

  /// Target date label
  ///
  /// In ko, this message translates to:
  /// **'목표일'**
  String get detailTabScheduleTargetDate;

  /// Attempt label
  ///
  /// In ko, this message translates to:
  /// **'{attemptCount}번째 · {attemptEncouragement}'**
  String detailTabAttempt(int attemptCount, String attemptEncouragement);

  /// Locale-specific encouragement shown beside a reread attempt
  ///
  /// In ko, this message translates to:
  /// **'끝까지 함께해요!'**
  String get detailTabAttemptEncouragement;

  /// Change button
  ///
  /// In ko, this message translates to:
  /// **'변경'**
  String get detailTabChangeButton;

  /// Goal achievement label
  ///
  /// In ko, this message translates to:
  /// **'목표 달성 현황'**
  String get detailTabGoalAchievement;

  /// Achievement stats
  ///
  /// In ko, this message translates to:
  /// **'{passedDays}일 중 {achievedCount}일 달성'**
  String detailTabAchievementStats(int passedDays, int achievedCount);

  /// Achieved legend
  ///
  /// In ko, this message translates to:
  /// **'달성'**
  String get detailTabLegendAchieved;

  /// Missed legend
  ///
  /// In ko, this message translates to:
  /// **'미달성'**
  String get detailTabLegendMissed;

  /// Scheduled legend
  ///
  /// In ko, this message translates to:
  /// **'예정'**
  String get detailTabLegendScheduled;

  /// No images message
  ///
  /// In ko, this message translates to:
  /// **'아직 추가된 사진이 없습니다'**
  String get memorablePagesNoImages;

  /// Add prompt
  ///
  /// In ko, this message translates to:
  /// **'하단 + 버튼으로 추가해보세요'**
  String get memorablePagesAddPrompt;

  /// Selected count
  ///
  /// In ko, this message translates to:
  /// **'{count}개 선택됨'**
  String memorablePagesSelected(int count);

  /// Sort by page descending
  ///
  /// In ko, this message translates to:
  /// **'페이지 높은순'**
  String get memorablePagesSortPageDesc;

  /// Sort by page ascending
  ///
  /// In ko, this message translates to:
  /// **'페이지 낮은순'**
  String get memorablePagesSortPageAsc;

  /// Sort by date descending
  ///
  /// In ko, this message translates to:
  /// **'최근 기록순'**
  String get memorablePagesSortDateDesc;

  /// Sort by date ascending
  ///
  /// In ko, this message translates to:
  /// **'오래된 기록순'**
  String get memorablePagesSortDateAsc;

  /// Sort by page
  ///
  /// In ko, this message translates to:
  /// **'페이지'**
  String get memorablePagesSortType;

  /// Sort by date
  ///
  /// In ko, this message translates to:
  /// **'날짜'**
  String get memorablePagesSortDate;

  /// Delete button
  ///
  /// In ko, this message translates to:
  /// **'삭제'**
  String get memorablePagesDeleteButton;

  /// Complete button
  ///
  /// In ko, this message translates to:
  /// **'완료'**
  String get memorablePagesCompleteButton;

  /// Select button
  ///
  /// In ko, this message translates to:
  /// **'선택'**
  String get memorablePagesSelectButton;

  /// Preview hint
  ///
  /// In ko, this message translates to:
  /// **'탭하여 상세 보기'**
  String get memorablePagesPreviewHint;

  /// Book title label
  ///
  /// In ko, this message translates to:
  /// **'도서 제목'**
  String get fullTitleSheetTitle;

  /// Title copied message
  ///
  /// In ko, this message translates to:
  /// **'제목이 복사되었습니다'**
  String get fullTitleSheetCopyMessage;

  /// Copy button
  ///
  /// In ko, this message translates to:
  /// **'복사하기'**
  String get fullTitleSheetCopyButton;

  /// View in store button
  ///
  /// In ko, this message translates to:
  /// **'서점에서 보기'**
  String get fullTitleSheetStoreButton;

  /// Delete confirmation message
  ///
  /// In ko, this message translates to:
  /// **'{count}개 항목을 삭제하시겠습니까?'**
  String deleteConfirmationItemCount(int count);

  /// Delete warning
  ///
  /// In ko, this message translates to:
  /// **'삭제한 항목은 복구할 수 없습니다.'**
  String get deleteConfirmationWarning;

  /// Cancel button
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get deleteConfirmationCancel;

  /// Delete button
  ///
  /// In ko, this message translates to:
  /// **'삭제'**
  String get deleteConfirmationButton;

  /// No progress records message
  ///
  /// In ko, this message translates to:
  /// **'진행률 기록이 없습니다'**
  String get progressHistoryNoRecords;

  /// Cumulative pages label
  ///
  /// In ko, this message translates to:
  /// **'📈 누적 페이지'**
  String get progressHistoryCumulativePages;

  /// Attempt label
  ///
  /// In ko, this message translates to:
  /// **'{attemptCount}번째 · {attemptEncouragement}'**
  String progressHistoryAttempt(int attemptCount, String attemptEncouragement);

  /// Record days label
  ///
  /// In ko, this message translates to:
  /// **'{recordCount}일 기록'**
  String progressHistoryRecordDays(int recordCount);

  /// Cumulative legend
  ///
  /// In ko, this message translates to:
  /// **'누적 페이지'**
  String get progressHistoryLegendCumulative;

  /// Daily legend
  ///
  /// In ko, this message translates to:
  /// **'일일 페이지'**
  String get progressHistoryLegendDaily;

  /// Cumulative chart label
  ///
  /// In ko, this message translates to:
  /// **'누적: {cumulativePage} p\n'**
  String progressHistoryChartCumulative(int cumulativePage);

  /// Daily chart label
  ///
  /// In ko, this message translates to:
  /// **'일일: +{dailyPage} p'**
  String progressHistoryChartDaily(int dailyPage);

  /// First completion milestone
  ///
  /// In ko, this message translates to:
  /// **'드디어 완독!'**
  String get progressHistoryMilestoneFirstCompletion;

  /// First completion message
  ///
  /// In ko, this message translates to:
  /// **'{attemptCount}번의 도전 끝에 완독에 성공했어요. 포기하지 않은 당신이 멋져요!'**
  String progressHistoryMilestoneFirstCompletionMsg(int attemptCount);

  /// Completion milestone
  ///
  /// In ko, this message translates to:
  /// **'완독 축하해요!'**
  String get progressHistoryMilestoneCompletion;

  /// Completion message
  ///
  /// In ko, this message translates to:
  /// **'목표를 달성했어요. 다음 책도 함께 읽어볼까요?'**
  String get progressHistoryMilestoneCompletionMsg;

  /// Retry milestone
  ///
  /// In ko, this message translates to:
  /// **'이번엔 완주해봐요'**
  String get progressHistoryMilestoneRetry;

  /// Retry message
  ///
  /// In ko, this message translates to:
  /// **'{attemptCount}번째 도전이에요. 목표일을 재설정하고 끝까지 읽어볼까요?'**
  String progressHistoryMilestoneRetryMsg(int attemptCount);

  /// Deadline passed milestone
  ///
  /// In ko, this message translates to:
  /// **'목표일이 지났어요'**
  String get progressHistoryMilestoneDeadlinePassed;

  /// Deadline passed message
  ///
  /// In ko, this message translates to:
  /// **'괜찮아요, 새 목표일을 설정하고 다시 시작해봐요!'**
  String get progressHistoryMilestoneDeadlinePassedMsg;

  /// Fast pace milestone
  ///
  /// In ko, this message translates to:
  /// **'놀라운 속도예요!'**
  String get progressHistoryMilestoneFastPace;

  /// Fast pace message
  ///
  /// In ko, this message translates to:
  /// **'예상보다 훨씬 빠르게 읽고 있어요. 이 페이스면 일찍 완독할 수 있겠어요!'**
  String get progressHistoryMilestoneFastPaceMsg;

  /// On track milestone
  ///
  /// In ko, this message translates to:
  /// **'순조롭게 진행 중!'**
  String get progressHistoryMilestoneOnTrack;

  /// On track message
  ///
  /// In ko, this message translates to:
  /// **'계획보다 앞서가고 있어요. 이대로만 하면 목표 달성 확실해요!'**
  String get progressHistoryMilestoneOnTrackMsg;

  /// On schedule milestone
  ///
  /// In ko, this message translates to:
  /// **'계획대로 진행 중'**
  String get progressHistoryMilestoneOnSchedule;

  /// On schedule message
  ///
  /// In ko, this message translates to:
  /// **'꾸준히 읽고 있어요. 오늘도 조금씩 읽어볼까요?'**
  String get progressHistoryMilestoneOnScheduleMsg;

  /// Behind milestone
  ///
  /// In ko, this message translates to:
  /// **'조금 더 속도를 내볼까요?'**
  String get progressHistoryMilestoneBehind;

  /// Behind message
  ///
  /// In ko, this message translates to:
  /// **'이번에는 꼭 완독해봐요. 매일 조금씩 더 읽으면 따라잡을 수 있어요!'**
  String get progressHistoryMilestoneBehindMsg;

  /// Fall behind milestone
  ///
  /// In ko, this message translates to:
  /// **'조금 더 읽어볼까요?'**
  String get progressHistoryMilestoneFallBehind;

  /// Fall behind message
  ///
  /// In ko, this message translates to:
  /// **'계획보다 살짝 뒤처졌어요. 오늘 조금 더 읽으면 따라잡을 수 있어요!'**
  String get progressHistoryMilestoneFallBehindMsg;

  /// Give up milestone
  ///
  /// In ko, this message translates to:
  /// **'포기하지 마세요!'**
  String get progressHistoryMilestoneGiveUp;

  /// Give up message
  ///
  /// In ko, this message translates to:
  /// **'{attemptCount}번째 도전 중이에요. 목표일을 조정하거나 더 집중해서 읽어봐요!'**
  String progressHistoryMilestoneGiveUpMsg(int attemptCount);

  /// Reset milestone
  ///
  /// In ko, this message translates to:
  /// **'목표 재설정이 필요할 수도'**
  String get progressHistoryMilestoneReset;

  /// Reset message
  ///
  /// In ko, this message translates to:
  /// **'현재 페이스로는 목표 달성이 어려워요. 목표일을 조정해볼까요?'**
  String get progressHistoryMilestoneResetMsg;

  /// Daily records label
  ///
  /// In ko, this message translates to:
  /// **'📅 일별 기록'**
  String get progressHistoryDailyRecords;

  /// Page label
  ///
  /// In ko, this message translates to:
  /// **'페이지'**
  String get progressHistoryPageLabel;

  /// Cumulative label
  ///
  /// In ko, this message translates to:
  /// **'누적: {page} 페이지'**
  String progressHistoryCumulativeLabel(int page);

  /// Daily target confirm title
  ///
  /// In ko, this message translates to:
  /// **'일일 목표 변경'**
  String get dailyTargetConfirmTitle;

  /// Daily target confirm message
  ///
  /// In ko, this message translates to:
  /// **'오늘의 목표는 수정할 수 없지만,\n내일부터 변경된 목표가 적용됩니다.'**
  String get dailyTargetConfirmMessage;

  /// Daily target confirm question
  ///
  /// In ko, this message translates to:
  /// **'변경하시겠어요?'**
  String get dailyTargetConfirmQuestion;

  /// Cancel button
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get dailyTargetConfirmCancel;

  /// Change button
  ///
  /// In ko, this message translates to:
  /// **'변경하기'**
  String get dailyTargetConfirmButton;

  /// Extracted text modal title
  ///
  /// In ko, this message translates to:
  /// **'추출된 텍스트'**
  String get widgetExtractedTextTitle;

  /// Extracted text modal subtitle
  ///
  /// In ko, this message translates to:
  /// **'추출된 내용을 확인해주세요. 직접 수정도 가능해요!'**
  String get widgetExtractedTextSubtitle;

  /// Apply button for extracted text
  ///
  /// In ko, this message translates to:
  /// **'적용하기'**
  String get widgetExtractedTextApply;

  /// Cancel button for extracted text
  ///
  /// In ko, this message translates to:
  /// **'다시 선택'**
  String get widgetExtractedTextCancel;

  /// Text input hint
  ///
  /// In ko, this message translates to:
  /// **'텍스트를 입력하세요'**
  String get widgetExtractedTextHint;

  /// Page number display
  ///
  /// In ko, this message translates to:
  /// **'페이지 {pageNumber}'**
  String widgetExtractedTextPage(int pageNumber);

  /// Full text view modal title
  ///
  /// In ko, this message translates to:
  /// **'기록 문구'**
  String get widgetFullTextTitle;

  /// Full text input hint
  ///
  /// In ko, this message translates to:
  /// **'텍스트를 입력하세요...'**
  String get widgetFullTextHint;

  /// Text copied message
  ///
  /// In ko, this message translates to:
  /// **'텍스트가 복사되었습니다.'**
  String get widgetFullTextCopied;

  /// Collapse button
  ///
  /// In ko, this message translates to:
  /// **'축소보기'**
  String get widgetFullTextCollapse;

  /// Copy button
  ///
  /// In ko, this message translates to:
  /// **'복사하기'**
  String get widgetFullTextCopy;

  /// Edit button
  ///
  /// In ko, this message translates to:
  /// **'수정하기'**
  String get widgetFullTextEdit;

  /// Clear all button
  ///
  /// In ko, this message translates to:
  /// **'모두 지우기'**
  String get widgetFullTextClearAll;

  /// Back to reading detail
  ///
  /// In ko, this message translates to:
  /// **'독서상세 메뉴로'**
  String get widgetNavigationBackToDetail;

  /// Year unit
  ///
  /// In ko, this message translates to:
  /// **'년'**
  String get widgetDatePickerYear;

  /// Month unit
  ///
  /// In ko, this message translates to:
  /// **'월'**
  String get widgetDatePickerMonth;

  /// Day unit
  ///
  /// In ko, this message translates to:
  /// **'일'**
  String get widgetDatePickerDay;

  /// AM
  ///
  /// In ko, this message translates to:
  /// **'오전'**
  String get widgetTimePickerAm;

  /// PM
  ///
  /// In ko, this message translates to:
  /// **'오후'**
  String get widgetTimePickerPm;

  /// Hour unit
  ///
  /// In ko, this message translates to:
  /// **'시'**
  String get widgetTimePickerHour;

  /// Minute unit
  ///
  /// In ko, this message translates to:
  /// **'분'**
  String get widgetTimePickerMinute;

  /// Bookstore selection title
  ///
  /// In ko, this message translates to:
  /// **'서점 선택'**
  String get widgetBookstoreSelectTitle;

  /// Bookstore search text
  ///
  /// In ko, this message translates to:
  /// **'\"{searchTitle}\" 검색'**
  String widgetBookstoreSearch(String searchTitle);

  /// Aladin bookstore name
  ///
  /// In ko, this message translates to:
  /// **'알라딘'**
  String get widgetBookstoreAladin;

  /// Kyobo bookstore name
  ///
  /// In ko, this message translates to:
  /// **'교보문고'**
  String get widgetBookstoreKyobo;

  /// Highlight edit title
  ///
  /// In ko, this message translates to:
  /// **'하이라이트 편집'**
  String get widgetHighlightEditTitle;

  /// Opacity label
  ///
  /// In ko, this message translates to:
  /// **'투명도'**
  String get widgetHighlightOpacity;

  /// Stroke width label
  ///
  /// In ko, this message translates to:
  /// **'굵기'**
  String get widgetHighlightStrokeWidth;

  /// Page update button
  ///
  /// In ko, this message translates to:
  /// **'페이지 업데이트'**
  String get widgetPageUpdate;

  /// View book detail in recommendation action sheet
  ///
  /// In ko, this message translates to:
  /// **'책 내용 상세보기'**
  String get widgetRecommendationViewDetail;

  /// Subtitle for view detail action
  ///
  /// In ko, this message translates to:
  /// **'서점에서 책 정보 확인'**
  String get widgetRecommendationViewDetailSubtitle;

  /// Start reading action in recommendation
  ///
  /// In ko, this message translates to:
  /// **'독서 시작'**
  String get widgetRecommendationStartReading;

  /// Subtitle for start reading action
  ///
  /// In ko, this message translates to:
  /// **'해당 책으로 독서 시작'**
  String get widgetRecommendationStartReadingSubtitle;

  /// Select bookstore title
  ///
  /// In ko, this message translates to:
  /// **'서점 선택'**
  String get widgetRecommendationSelectBookstore;

  /// Search bookstore subtitle
  ///
  /// In ko, this message translates to:
  /// **'\'{searchTitle}\' 검색 결과'**
  String widgetRecommendationSearchBookstore(String searchTitle);

  /// Text copied message in recall widgets
  ///
  /// In ko, this message translates to:
  /// **'텍스트가 복사되었습니다'**
  String get recallTextCopied;

  /// Record label in source detail modal
  ///
  /// In ko, this message translates to:
  /// **'기록'**
  String get recallRecordLabel;

  /// Global recall search title
  ///
  /// In ko, this message translates to:
  /// **'모든 기록 검색'**
  String get recallGlobalSearchTitle;

  /// Global search in progress message
  ///
  /// In ko, this message translates to:
  /// **'모든 책에서 검색하는 중...'**
  String get recallGlobalSearching;

  /// Recent global searches section title
  ///
  /// In ko, this message translates to:
  /// **'최근 전역 검색'**
  String get recallRecentGlobalSearches;

  /// Global search empty state title
  ///
  /// In ko, this message translates to:
  /// **'모든 독서 기록에서 검색하세요'**
  String get recallGlobalEmptyTitle;

  /// Global search empty state subtitle
  ///
  /// In ko, this message translates to:
  /// **'여러 책에 흩어진 기록들을\nAI가 종합하여 찾아드립니다'**
  String get recallGlobalEmptySubtitle;

  /// Sources by book count label
  ///
  /// In ko, this message translates to:
  /// **'참고한 기록 ({count}권)'**
  String recallSourcesByBookCount(int count);

  /// More books count label
  ///
  /// In ko, this message translates to:
  /// **'{count}권 더 보기'**
  String recallMoreBooksCount(int count);

  /// AI answer label
  ///
  /// In ko, this message translates to:
  /// **'AI 답변'**
  String get recallAIAnswer;

  /// Global search hint text
  ///
  /// In ko, this message translates to:
  /// **'예: \"습관에 대해 어떤 내용이 있었지?\"'**
  String get recallGlobalSearchHint;

  /// My records search title
  ///
  /// In ko, this message translates to:
  /// **'내 기록 검색'**
  String get recallMyRecordsSearchTitle;

  /// My records search in progress message
  ///
  /// In ko, this message translates to:
  /// **'당신의 기록을 검색하는 중...'**
  String get recallMyRecordsSearching;

  /// Recent searches section title
  ///
  /// In ko, this message translates to:
  /// **'최근 검색'**
  String get recallRecentSearches;

  /// Suggested questions section title
  ///
  /// In ko, this message translates to:
  /// **'추천 질문'**
  String get recallSuggestedQuestions;

  /// Recall search empty state title
  ///
  /// In ko, this message translates to:
  /// **'궁금한 내용을 검색해보세요'**
  String get recallEmptyTitle;

  /// Recall search empty state subtitle
  ///
  /// In ko, this message translates to:
  /// **'하이라이트, 메모, 사진 속에서 찾아드립니다'**
  String get recallEmptySubtitle;

  /// Related records section title
  ///
  /// In ko, this message translates to:
  /// **'관련 기록'**
  String get recallRelatedRecords;

  /// Copy button label
  ///
  /// In ko, this message translates to:
  /// **'복사'**
  String get recallCopyButton;

  /// Just now time label
  ///
  /// In ko, this message translates to:
  /// **'방금 전'**
  String get recallJustNow;

  /// Minutes ago time label
  ///
  /// In ko, this message translates to:
  /// **'{count}분 전'**
  String recallMinutesAgo(int count);

  /// Hours ago time label
  ///
  /// In ko, this message translates to:
  /// **'{count}시간 전'**
  String recallHoursAgo(int count);

  /// Days ago time label
  ///
  /// In ko, this message translates to:
  /// **'{count}일 전'**
  String recallDaysAgo(int count);

  /// My records search hint text
  ///
  /// In ko, this message translates to:
  /// **'예: \"저자가 습관에 대해 뭐라고 했지?\"'**
  String get recallMyRecordsSearchHint;

  /// Page label
  ///
  /// In ko, this message translates to:
  /// **'페이지'**
  String get recallPageLabel;

  /// Record count label
  ///
  /// In ko, this message translates to:
  /// **'{count}개 기록'**
  String recallRecordCountLabel(int count);

  /// Content copied message in record detail sheet
  ///
  /// In ko, this message translates to:
  /// **'내용이 복사되었습니다'**
  String get recallContentCopied;

  /// View in book button label
  ///
  /// In ko, this message translates to:
  /// **'이 책에서 보기'**
  String get recallViewInBook;

  /// Page unit in book list cards
  ///
  /// In ko, this message translates to:
  /// **'페이지'**
  String get bookListPageUnit;

  /// Days to complete book message
  ///
  /// In ko, this message translates to:
  /// **'{days}일만에 완독'**
  String completedBookDaysToComplete(int days);

  /// Same day completion message
  ///
  /// In ko, this message translates to:
  /// **'당일 완독'**
  String get completedBookSameDayComplete;

  /// Achievement rate label
  ///
  /// In ko, this message translates to:
  /// **'달성률 {rate}%'**
  String completedBookAchievementRate(int rate);

  /// Unknown date label for paused book
  ///
  /// In ko, this message translates to:
  /// **'알 수 없음'**
  String get pausedBookUnknownDate;

  /// Planned start date label
  ///
  /// In ko, this message translates to:
  /// **'시작 예정: {date}'**
  String plannedBookStartDate(String date);

  /// Undetermined start date label
  ///
  /// In ko, this message translates to:
  /// **'시작일 미정'**
  String get plannedBookStartDateUndetermined;

  /// Priority selector label
  ///
  /// In ko, this message translates to:
  /// **'우선순위 (선택사항)'**
  String get prioritySelectorLabel;

  /// Status selector label
  ///
  /// In ko, this message translates to:
  /// **'독서 상태'**
  String get statusSelectorLabel;

  /// Planned status label
  ///
  /// In ko, this message translates to:
  /// **'읽을 예정'**
  String get statusPlannedLabel;

  /// Reading status label
  ///
  /// In ko, this message translates to:
  /// **'바로 시작'**
  String get statusReadingLabel;

  /// Note content type
  ///
  /// In ko, this message translates to:
  /// **'메모'**
  String get contentTypeNote;

  /// Business/Economics genre
  ///
  /// In ko, this message translates to:
  /// **'경제경영'**
  String get genreBusinessEconomics;

  /// Genre message for novel
  ///
  /// In ko, this message translates to:
  /// **'당신은 문학 소년이군요!'**
  String get genreMessageNovel1;

  /// Genre message for novel
  ///
  /// In ko, this message translates to:
  /// **'이야기 속에서 살고 있는 당신'**
  String get genreMessageNovel2;

  /// Genre message for novel
  ///
  /// In ko, this message translates to:
  /// **'소설의 세계에 푹 빠진 독서가'**
  String get genreMessageNovel3;

  /// Genre message for literature
  ///
  /// In ko, this message translates to:
  /// **'당신은 문학 소년이군요!'**
  String get genreMessageLiterature1;

  /// Genre message for literature
  ///
  /// In ko, this message translates to:
  /// **'문학의 깊이를 아는 독자'**
  String get genreMessageLiterature2;

  /// Genre message for literature
  ///
  /// In ko, this message translates to:
  /// **'글의 아름다움을 즐기는 분'**
  String get genreMessageLiterature3;

  /// Genre message for self-help
  ///
  /// In ko, this message translates to:
  /// **'끊임없이 성장하는 당신!'**
  String get genreMessageSelfHelp1;

  /// Genre message for self-help
  ///
  /// In ko, this message translates to:
  /// **'발전을 멈추지 않는 독서가'**
  String get genreMessageSelfHelp2;

  /// Genre message for self-help
  ///
  /// In ko, this message translates to:
  /// **'더 나은 내일을 준비하는 중'**
  String get genreMessageSelfHelp3;

  /// Genre message for business
  ///
  /// In ko, this message translates to:
  /// **'비즈니스 마인드가 뛰어나시네요!'**
  String get genreMessageBusiness1;

  /// Genre message for business
  ///
  /// In ko, this message translates to:
  /// **'성공을 향해 달려가는 중'**
  String get genreMessageBusiness2;

  /// Genre message for business
  ///
  /// In ko, this message translates to:
  /// **'미래의 CEO 감이에요'**
  String get genreMessageBusiness3;

  /// Genre message for humanities
  ///
  /// In ko, this message translates to:
  /// **'깊이 있는 사색을 즐기시는군요'**
  String get genreMessageHumanities1;

  /// Genre message for humanities
  ///
  /// In ko, this message translates to:
  /// **'철학적 사유를 즐기는 독자'**
  String get genreMessageHumanities2;

  /// Genre message for humanities
  ///
  /// In ko, this message translates to:
  /// **'인간과 세상을 탐구하는 분'**
  String get genreMessageHumanities3;

  /// Genre message for science
  ///
  /// In ko, this message translates to:
  /// **'호기심 많은 탐험가시네요!'**
  String get genreMessageScience1;

  /// Genre message for science
  ///
  /// In ko, this message translates to:
  /// **'세상의 원리를 파헤치는 중'**
  String get genreMessageScience2;

  /// Genre message for science
  ///
  /// In ko, this message translates to:
  /// **'과학적 사고의 소유자'**
  String get genreMessageScience3;

  /// Genre message for history
  ///
  /// In ko, this message translates to:
  /// **'역사에서 지혜를 찾는 분이시네요'**
  String get genreMessageHistory1;

  /// Genre message for history
  ///
  /// In ko, this message translates to:
  /// **'과거를 통해 미래를 보는 눈'**
  String get genreMessageHistory2;

  /// Genre message for history
  ///
  /// In ko, this message translates to:
  /// **'역사 덕후의 기질이 보여요'**
  String get genreMessageHistory3;

  /// Genre message for essay
  ///
  /// In ko, this message translates to:
  /// **'삶의 이야기에 공감하시는 분'**
  String get genreMessageEssay1;

  /// Genre message for essay
  ///
  /// In ko, this message translates to:
  /// **'일상 속 의미를 찾는 독자'**
  String get genreMessageEssay2;

  /// Genre message for essay
  ///
  /// In ko, this message translates to:
  /// **'따뜻한 감성의 소유자'**
  String get genreMessageEssay3;

  /// Genre message for poetry
  ///
  /// In ko, this message translates to:
  /// **'감성이 풍부한 시인의 영혼'**
  String get genreMessagePoetry1;

  /// Genre message for poetry
  ///
  /// In ko, this message translates to:
  /// **'언어의 아름다움을 아는 분'**
  String get genreMessagePoetry2;

  /// Genre message for poetry
  ///
  /// In ko, this message translates to:
  /// **'시적 감수성이 뛰어나시네요'**
  String get genreMessagePoetry3;

  /// Genre message for comic
  ///
  /// In ko, this message translates to:
  /// **'재미와 감동을 동시에 즐기는 분'**
  String get genreMessageComic1;

  /// Genre message for comic
  ///
  /// In ko, this message translates to:
  /// **'그림으로 이야기를 읽는 독자'**
  String get genreMessageComic2;

  /// Genre message for comic
  ///
  /// In ko, this message translates to:
  /// **'만화의 매력을 아는 분'**
  String get genreMessageComic3;

  /// Genre message for uncategorized
  ///
  /// In ko, this message translates to:
  /// **'다양한 분야를 섭렵하는 중!'**
  String get genreMessageUncategorized1;

  /// Genre message for uncategorized
  ///
  /// In ko, this message translates to:
  /// **'장르를 가리지 않는 독서가'**
  String get genreMessageUncategorized2;

  /// Genre message for uncategorized
  ///
  /// In ko, this message translates to:
  /// **'책이라면 다 좋아하시는 분'**
  String get genreMessageUncategorized3;

  /// Default genre message
  ///
  /// In ko, this message translates to:
  /// **'{genre} 분야의 전문가시네요!'**
  String genreMessageDefault(String genre);

  /// Default genre message 2
  ///
  /// In ko, this message translates to:
  /// **'{genre}에 깊은 관심을 가지신 분'**
  String genreMessageDefault2(String genre);

  /// Default genre message 3
  ///
  /// In ko, this message translates to:
  /// **'{genre} 마니아의 기질이 보여요'**
  String genreMessageDefault3(String genre);

  /// Paywall screen title
  ///
  /// In ko, this message translates to:
  /// **'Bookgolas Pro'**
  String get paywallTitle;

  /// Paywall screen subtitle
  ///
  /// In ko, this message translates to:
  /// **'모든 기능을 제한 없이 사용하세요'**
  String get paywallSubtitle;

  /// Unlimited concurrent reading
  ///
  /// In ko, this message translates to:
  /// **'동시 읽기 무제한'**
  String get paywallBenefit1;

  /// AI Recall monthly usage
  ///
  /// In ko, this message translates to:
  /// **'AI Recall 무제한'**
  String get paywallBenefit2;

  /// Reading insights and statistics
  ///
  /// In ko, this message translates to:
  /// **'독서 인사이트 및 통계'**
  String get paywallBenefit3;

  /// Monthly subscription
  ///
  /// In ko, this message translates to:
  /// **'월간 구독'**
  String get paywallMonthly;

  /// Monthly price
  ///
  /// In ko, this message translates to:
  /// **'US\$2.99'**
  String get paywallMonthlyPrice;

  /// Per month label
  ///
  /// In ko, this message translates to:
  /// **'/월'**
  String get paywallPerMonth;

  /// Yearly subscription
  ///
  /// In ko, this message translates to:
  /// **'연간 구독'**
  String get paywallYearly;

  /// Yearly price
  ///
  /// In ko, this message translates to:
  /// **'US\$19.99'**
  String get paywallYearlyPrice;

  /// Per year label
  ///
  /// In ko, this message translates to:
  /// **'/년'**
  String get paywallPerYear;

  /// Yearly savings message
  ///
  /// In ko, this message translates to:
  /// **'연간 구독 시 44% 절약'**
  String get paywallYearlySavings;

  /// Restore purchases button
  ///
  /// In ko, this message translates to:
  /// **'이전 구매 복원'**
  String get paywallRestore;

  /// Restore success message
  ///
  /// In ko, this message translates to:
  /// **'구독이 복원되었습니다'**
  String get paywallRestoreSuccess;

  /// Title when concurrent reading limit reached
  ///
  /// In ko, this message translates to:
  /// **'동시 읽기 제한'**
  String get concurrentReadingLimitTitle;

  /// Message when concurrent reading limit reached
  ///
  /// In ko, this message translates to:
  /// **'무료 사용자는 동시에 3권까지 읽을 수 있습니다. Pro로 업그레이드하여 무제한으로 이용하세요.'**
  String get concurrentReadingLimitMessage;

  /// Title when AI Recall limit reached
  ///
  /// In ko, this message translates to:
  /// **'AI Recall 사용량 초과'**
  String get aiRecallLimitTitle;

  /// Message when AI Recall limit reached
  ///
  /// In ko, this message translates to:
  /// **'이번 달 AI Recall 사용 횟수를 모두 소진했습니다.'**
  String get aiRecallLimitMessage;

  /// Remaining AI Recall uses
  ///
  /// In ko, this message translates to:
  /// **'이번 달 남은 횟수: {count}회'**
  String aiRecallRemainingUses(int count);

  /// Subscription screen title
  ///
  /// In ko, this message translates to:
  /// **'구독 관리'**
  String get subscriptionTitle;

  /// Pro subscription status
  ///
  /// In ko, this message translates to:
  /// **'Bookgolas Pro'**
  String get subscriptionProStatus;

  /// Free user status
  ///
  /// In ko, this message translates to:
  /// **'무료 사용자'**
  String get subscriptionFreeStatus;

  /// Pro subscription description
  ///
  /// In ko, this message translates to:
  /// **'모든 기능을 무제한으로 이용하세요'**
  String get subscriptionProDescription;

  /// Free user description
  ///
  /// In ko, this message translates to:
  /// **'기능 제한이 적용됩니다'**
  String get subscriptionFreeDescription;

  /// Upgrade to Pro title
  ///
  /// In ko, this message translates to:
  /// **'Pro로 업그레이드'**
  String get subscriptionUpgradeTitle;

  /// Popular subscription badge
  ///
  /// In ko, this message translates to:
  /// **'인기'**
  String get subscriptionPopular;

  /// Monthly subscription
  ///
  /// In ko, this message translates to:
  /// **'월간 구독'**
  String get subscriptionMonthly;

  /// Monthly price
  ///
  /// In ko, this message translates to:
  /// **'US\$2.99'**
  String get subscriptionMonthlyPrice;

  /// Per month label
  ///
  /// In ko, this message translates to:
  /// **'/월'**
  String get subscriptionPerMonth;

  /// Yearly subscription
  ///
  /// In ko, this message translates to:
  /// **'연간 구독'**
  String get subscriptionYearly;

  /// Yearly price
  ///
  /// In ko, this message translates to:
  /// **'US\$19.99'**
  String get subscriptionYearlyPrice;

  /// Per year label
  ///
  /// In ko, this message translates to:
  /// **'/년'**
  String get subscriptionPerYear;

  /// Yearly savings
  ///
  /// In ko, this message translates to:
  /// **'44% 절약'**
  String get subscriptionYearlySavings;

  /// Pro benefits title
  ///
  /// In ko, this message translates to:
  /// **'Pro 혜택'**
  String get subscriptionBenefitsTitle;

  /// Unlimited concurrent reading
  ///
  /// In ko, this message translates to:
  /// **'동시 읽기 무제한'**
  String get subscriptionBenefit1;

  /// AI Recall monthly usage
  ///
  /// In ko, this message translates to:
  /// **'AI Recall 무제한'**
  String get subscriptionBenefit2;

  /// Reading insights
  ///
  /// In ko, this message translates to:
  /// **'독서 인사이트 및 통계'**
  String get subscriptionBenefit3;

  /// Manage subscription title
  ///
  /// In ko, this message translates to:
  /// **'구독 관리'**
  String get subscriptionManageTitle;

  /// Restore purchases
  ///
  /// In ko, this message translates to:
  /// **'이전 구매 복원'**
  String get subscriptionRestore;

  /// Subscription settings
  ///
  /// In ko, this message translates to:
  /// **'구독 설정'**
  String get subscriptionManageSubscription;

  /// Change or cancel subscription
  ///
  /// In ko, this message translates to:
  /// **'구독 변경 또는 해지'**
  String get subscriptionManageSubtitle;

  /// Restore success message
  ///
  /// In ko, this message translates to:
  /// **'구독이 복원되었습니다'**
  String get subscriptionRestoreSuccess;

  /// Restore failed message
  ///
  /// In ko, this message translates to:
  /// **'복원에 실패했습니다'**
  String get subscriptionRestoreFailed;

  /// Pro upgrade banner title
  ///
  /// In ko, this message translates to:
  /// **'Pro로 업그레이드'**
  String get proUpgradeBannerTitle;

  /// Pro upgrade banner subtitle
  ///
  /// In ko, this message translates to:
  /// **'동시 읽기 · AI Recall 무제한'**
  String get proUpgradeBannerSubtitle;

  /// Pro upgrade CTA button
  ///
  /// In ko, this message translates to:
  /// **'업그레이드하기'**
  String get proUpgradeBannerCta;

  /// Mini pro upgrade banner
  ///
  /// In ko, this message translates to:
  /// **'Pro로 무제한 이용하기'**
  String get proUpgradeBannerMini;

  /// Mini pro upgrade banner description
  ///
  /// In ko, this message translates to:
  /// **'AI 기록 검색, 독서 인사이트 등 모든 기능을 제한 없이'**
  String get proUpgradeBannerMiniDesc;

  /// Upgrade to Pro in my page
  ///
  /// In ko, this message translates to:
  /// **'Pro로 업그레이드'**
  String get myPageSubscriptionUpgrade;

  /// Manage subscription in my page
  ///
  /// In ko, this message translates to:
  /// **'구독 관리'**
  String get myPageSubscriptionManage;

  /// No description provided for @myPageNotificationDisabled.
  ///
  /// In ko, this message translates to:
  /// **'알림이 비활성화됨'**
  String get myPageNotificationDisabled;

  /// No description provided for @myPageTestNotificationSent.
  ///
  /// In ko, this message translates to:
  /// **'테스트 알림이 전송됨'**
  String get myPageTestNotificationSent;

  /// No description provided for @barcodeScannerHint.
  ///
  /// In ko, this message translates to:
  /// **'바코드를 프레임 안에 맞춰주세요'**
  String get barcodeScannerHint;

  /// No description provided for @scannerErrorDefault.
  ///
  /// In ko, this message translates to:
  /// **'스캐너 오류가 발생했습니다'**
  String get scannerErrorDefault;

  /// No description provided for @extractingText.
  ///
  /// In ko, this message translates to:
  /// **'텍스트 추출 중...'**
  String get extractingText;

  /// No description provided for @ocrExtractionFailed.
  ///
  /// In ko, this message translates to:
  /// **'텍스트를 추출하지 못했어요. 이미지와 네트워크를 확인한 뒤 다시 시도해주세요.'**
  String get ocrExtractionFailed;

  /// No description provided for @extractTextConfirmTitle.
  ///
  /// In ko, this message translates to:
  /// **'텍스트를 추출하시겠어요?'**
  String get extractTextConfirmTitle;

  /// No description provided for @extractTextFreeRemaining.
  ///
  /// In ko, this message translates to:
  /// **'오늘 남은 무료 추출: {remaining}/{total}회'**
  String extractTextFreeRemaining(int remaining, int total);

  /// No description provided for @ocrProUnlimitedButton.
  ///
  /// In ko, this message translates to:
  /// **'Pro 멤버십은 무제한으로 추출할 수 있어요!'**
  String get ocrProUnlimitedButton;

  /// No description provided for @ocrLimitReachedTitle.
  ///
  /// In ko, this message translates to:
  /// **'오늘의 무료 추출 횟수를 모두 사용했어요'**
  String get ocrLimitReachedTitle;

  /// No description provided for @ocrLimitReachedMessage.
  ///
  /// In ko, this message translates to:
  /// **'Pro 멤버십으로 업그레이드하면\n매일 무제한으로 텍스트를 추출할 수 있어요'**
  String get ocrLimitReachedMessage;

  /// No description provided for @ocrLimitReachedUpgrade.
  ///
  /// In ko, this message translates to:
  /// **'Pro로 업그레이드'**
  String get ocrLimitReachedUpgrade;

  /// No description provided for @noThanksButton.
  ///
  /// In ko, this message translates to:
  /// **'괜찮아요'**
  String get noThanksButton;

  /// No description provided for @extractButton.
  ///
  /// In ko, this message translates to:
  /// **'추출하기'**
  String get extractButton;

  /// No description provided for @ocrAreaSelectTitle.
  ///
  /// In ko, this message translates to:
  /// **'추출할 영역 선택'**
  String get ocrAreaSelectTitle;

  /// No description provided for @imageLoadFailed.
  ///
  /// In ko, this message translates to:
  /// **'이미지 로드 실패'**
  String get imageLoadFailed;

  /// No description provided for @extractTextOverwriteMessage.
  ///
  /// In ko, this message translates to:
  /// **'기존 텍스트를 덮어씁니다'**
  String get extractTextOverwriteMessage;

  /// No description provided for @loadingImage.
  ///
  /// In ko, this message translates to:
  /// **'이미지 로딩 중...'**
  String get loadingImage;

  /// No description provided for @ocrReExtractionFailed.
  ///
  /// In ko, this message translates to:
  /// **'텍스트를 다시 추출하지 못했어요. 잠시 후 다시 시도해주세요.'**
  String get ocrReExtractionFailed;

  /// No description provided for @reScanButton.
  ///
  /// In ko, this message translates to:
  /// **'다시 스캔'**
  String get reScanButton;

  /// No description provided for @documentScanFailed.
  ///
  /// In ko, this message translates to:
  /// **'문서 스캔 실패'**
  String get documentScanFailed;

  /// No description provided for @expectedSchedule.
  ///
  /// In ko, this message translates to:
  /// **'예상 스케줄'**
  String get expectedSchedule;

  /// No description provided for @dailyTargetChangeTitle.
  ///
  /// In ko, this message translates to:
  /// **'일일 목표 변경'**
  String get dailyTargetChangeTitle;

  /// No description provided for @pagesPerDay.
  ///
  /// In ko, this message translates to:
  /// **'페이지/일'**
  String get pagesPerDay;

  /// No description provided for @bookInfoNotFound.
  ///
  /// In ko, this message translates to:
  /// **'책 정보를 찾을 수 없습니다'**
  String get bookInfoNotFound;

  /// No description provided for @goalChangeFailed.
  ///
  /// In ko, this message translates to:
  /// **'목표 변경 실패'**
  String get goalChangeFailed;

  /// No description provided for @editReadingPlanTitle.
  ///
  /// In ko, this message translates to:
  /// **'독서 계획 수정'**
  String get editReadingPlanTitle;

  /// No description provided for @editPlannedStartDate.
  ///
  /// In ko, this message translates to:
  /// **'시작 예정일'**
  String get editPlannedStartDate;

  /// No description provided for @validationEnterNumber.
  ///
  /// In ko, this message translates to:
  /// **'숫자를 입력해주세요'**
  String get validationEnterNumber;

  /// No description provided for @validationPageMinimum.
  ///
  /// In ko, this message translates to:
  /// **'페이지는 0 이상이어야 합니다'**
  String get validationPageMinimum;

  /// No description provided for @validationPageExceedsTotal.
  ///
  /// In ko, this message translates to:
  /// **'총 페이지({totalPages})를 초과할 수 없습니다'**
  String validationPageExceedsTotal(int totalPages);

  /// No description provided for @validationPageBelowCurrent.
  ///
  /// In ko, this message translates to:
  /// **'현재 페이지({currentPage})보다 작을 수 없습니다'**
  String validationPageBelowCurrent(int currentPage);

  /// No description provided for @updatePageTitle.
  ///
  /// In ko, this message translates to:
  /// **'페이지 업데이트'**
  String get updatePageTitle;

  /// No description provided for @currentPageLabel.
  ///
  /// In ko, this message translates to:
  /// **'현재: {page}p'**
  String currentPageLabel(int page);

  /// No description provided for @totalPageLabel.
  ///
  /// In ko, this message translates to:
  /// **'총: {page}p'**
  String totalPageLabel(int page);

  /// No description provided for @newPageNumber.
  ///
  /// In ko, this message translates to:
  /// **'새 페이지 번호'**
  String get newPageNumber;

  /// No description provided for @updateButton.
  ///
  /// In ko, this message translates to:
  /// **'업데이트'**
  String get updateButton;

  /// No description provided for @changeTargetDateTitle.
  ///
  /// In ko, this message translates to:
  /// **'목표일 변경'**
  String get changeTargetDateTitle;

  /// No description provided for @attemptChangeMessage.
  ///
  /// In ko, this message translates to:
  /// **'{attempt}번째 도전이 시작됩니다'**
  String attemptChangeMessage(int attempt);

  /// No description provided for @confirmChange.
  ///
  /// In ko, this message translates to:
  /// **'변경 확인'**
  String get confirmChange;

  /// No description provided for @searchRecordsButton.
  ///
  /// In ko, this message translates to:
  /// **'기록 검색'**
  String get searchRecordsButton;

  /// No description provided for @resetConfirmMessage.
  ///
  /// In ko, this message translates to:
  /// **'정말 초기화하시겠습니까?'**
  String get resetConfirmMessage;

  /// No description provided for @resetButton.
  ///
  /// In ko, this message translates to:
  /// **'초기화'**
  String get resetButton;

  /// No description provided for @addRecordTitle.
  ///
  /// In ko, this message translates to:
  /// **'기록 추가'**
  String get addRecordTitle;

  /// No description provided for @highlightLabel.
  ///
  /// In ko, this message translates to:
  /// **'하이라이트'**
  String get highlightLabel;

  /// No description provided for @highlightWithCount.
  ///
  /// In ko, this message translates to:
  /// **'하이라이트 ({count})'**
  String highlightWithCount(int count);

  /// No description provided for @extractTextButton.
  ///
  /// In ko, this message translates to:
  /// **'텍스트 추출'**
  String get extractTextButton;

  /// No description provided for @replaceButton.
  ///
  /// In ko, this message translates to:
  /// **'교체하기'**
  String get replaceButton;

  /// No description provided for @tapToAddImage.
  ///
  /// In ko, this message translates to:
  /// **'탭하여 이미지 추가'**
  String get tapToAddImage;

  /// No description provided for @optionalLabel.
  ///
  /// In ko, this message translates to:
  /// **'(선택사항)'**
  String get optionalLabel;

  /// No description provided for @recallPage.
  ///
  /// In ko, this message translates to:
  /// **'페이지'**
  String get recallPage;

  /// No description provided for @recordHint.
  ///
  /// In ko, this message translates to:
  /// **'생각을 기록해주세요...'**
  String get recordHint;

  /// No description provided for @recordTextLabel.
  ///
  /// In ko, this message translates to:
  /// **'기록 텍스트'**
  String get recordTextLabel;

  /// No description provided for @viewFullButton.
  ///
  /// In ko, this message translates to:
  /// **'전체보기'**
  String get viewFullButton;

  /// No description provided for @clearAllButton.
  ///
  /// In ko, this message translates to:
  /// **'전체 삭제'**
  String get clearAllButton;

  /// No description provided for @uploadButton.
  ///
  /// In ko, this message translates to:
  /// **'업로드'**
  String get uploadButton;

  /// No description provided for @uploading.
  ///
  /// In ko, this message translates to:
  /// **'업로드 중...'**
  String get uploading;

  /// No description provided for @unsavedChangesMessage.
  ///
  /// In ko, this message translates to:
  /// **'저장되지 않은 변경 사항이 있습니다'**
  String get unsavedChangesMessage;

  /// No description provided for @discardChangesButton.
  ///
  /// In ko, this message translates to:
  /// **'버리기'**
  String get discardChangesButton;

  /// No description provided for @continueEditingButton.
  ///
  /// In ko, this message translates to:
  /// **'계속 편집'**
  String get continueEditingButton;

  /// No description provided for @pageExceedsTotalError.
  ///
  /// In ko, this message translates to:
  /// **'총 페이지({totalPages})를 초과할 수 없습니다'**
  String pageExceedsTotalError(int totalPages);

  /// No description provided for @pageNotSet.
  ///
  /// In ko, this message translates to:
  /// **'페이지 미설정'**
  String get pageNotSet;

  /// No description provided for @textInputHint.
  ///
  /// In ko, this message translates to:
  /// **'텍스트 입력...'**
  String get textInputHint;

  /// No description provided for @textCopied.
  ///
  /// In ko, this message translates to:
  /// **'텍스트 복사됨'**
  String get textCopied;

  /// No description provided for @copyButton.
  ///
  /// In ko, this message translates to:
  /// **'복사'**
  String get copyButton;

  /// No description provided for @editButton.
  ///
  /// In ko, this message translates to:
  /// **'수정'**
  String get editButton;

  /// No description provided for @noRecordedText.
  ///
  /// In ko, this message translates to:
  /// **'기록된 텍스트 없음'**
  String get noRecordedText;

  /// No description provided for @bookInfoDetail.
  ///
  /// In ko, this message translates to:
  /// **'도서 상세'**
  String get bookInfoDetail;

  /// No description provided for @invalidUrl.
  ///
  /// In ko, this message translates to:
  /// **'잘못된 URL'**
  String get invalidUrl;

  /// No description provided for @bookReviewTabTitle.
  ///
  /// In ko, this message translates to:
  /// **'독후감'**
  String get bookReviewTabTitle;

  /// No description provided for @bookDetailDeleteReading.
  ///
  /// In ko, this message translates to:
  /// **'독서 삭제'**
  String get bookDetailDeleteReading;

  /// No description provided for @bookDetailSchedule.
  ///
  /// In ko, this message translates to:
  /// **'독서 일정'**
  String get bookDetailSchedule;

  /// No description provided for @bookDetailGoalProgress.
  ///
  /// In ko, this message translates to:
  /// **'목표 진행'**
  String get bookDetailGoalProgress;

  /// No description provided for @bookDetailAchievementStatus.
  ///
  /// In ko, this message translates to:
  /// **'{total}일 중 {achieved}일 달성'**
  String bookDetailAchievementStatus(int achieved, int total);

  /// No description provided for @bookDetailNoPhotos.
  ///
  /// In ko, this message translates to:
  /// **'사진이 없습니다'**
  String get bookDetailNoPhotos;

  /// No description provided for @bookDetailAddPhotoHint.
  ///
  /// In ko, this message translates to:
  /// **'아래 + 버튼으로 추가하세요'**
  String get bookDetailAddPhotoHint;

  /// No description provided for @memorablePagesSortByPage.
  ///
  /// In ko, this message translates to:
  /// **'페이지순'**
  String get memorablePagesSortByPage;

  /// No description provided for @memorablePagesSortByDate.
  ///
  /// In ko, this message translates to:
  /// **'날짜순'**
  String get memorablePagesSortByDate;

  /// No description provided for @memorablePagesDelete.
  ///
  /// In ko, this message translates to:
  /// **'삭제'**
  String get memorablePagesDelete;

  /// No description provided for @memorablePagesDone.
  ///
  /// In ko, this message translates to:
  /// **'완료'**
  String get memorablePagesDone;

  /// No description provided for @memorablePagesSelect.
  ///
  /// In ko, this message translates to:
  /// **'선택'**
  String get memorablePagesSelect;

  /// No description provided for @noProgressRecords.
  ///
  /// In ko, this message translates to:
  /// **'진행 기록 없음'**
  String get noProgressRecords;

  /// No description provided for @historyTabCumulativePages.
  ///
  /// In ko, this message translates to:
  /// **'누적 페이지'**
  String get historyTabCumulativePages;

  /// No description provided for @historyTabDailyPages.
  ///
  /// In ko, this message translates to:
  /// **'일일 페이지'**
  String get historyTabDailyPages;

  /// History chart mode and legend for reading time
  ///
  /// In ko, this message translates to:
  /// **'독서 시간'**
  String get historyTabReadingTime;

  /// Cumulative page count in chart tooltip
  ///
  /// In ko, this message translates to:
  /// **'누적: {page}p\n'**
  String historyTabChartCumulativeTooltip(int page);

  /// Daily page count in chart tooltip
  ///
  /// In ko, this message translates to:
  /// **'일일: +{page}p'**
  String historyTabChartDailyTooltip(int page);

  /// Short duration label in seconds for chart axis
  ///
  /// In ko, this message translates to:
  /// **'{seconds}초'**
  String historyTabDurationSeconds(int seconds);

  /// Short duration label in minutes for chart axis
  ///
  /// In ko, this message translates to:
  /// **'{minutes}분'**
  String historyTabDurationMinutes(int minutes);

  /// Short duration label in hours for chart axis
  ///
  /// In ko, this message translates to:
  /// **'{hours}시간'**
  String historyTabDurationHours(int hours);

  /// Short duration label in hours and minutes for chart axis
  ///
  /// In ko, this message translates to:
  /// **'{hours}시간 {minutes}분'**
  String historyTabDurationHoursMinutes(int hours, int minutes);

  /// Duration label in hours, minutes, and seconds
  ///
  /// In ko, this message translates to:
  /// **'{hours}시간 {minutes}분 {seconds}초'**
  String historyTabDurationHoursMinutesSeconds(
    int hours,
    int minutes,
    int seconds,
  );

  /// Attempt number and encouragement badge in history
  ///
  /// In ko, this message translates to:
  /// **'{attempt}번째 · {encouragement}'**
  String historyTabAttemptBadge(int attempt, String encouragement);

  /// Heading for reading time statistics
  ///
  /// In ko, this message translates to:
  /// **'⏱️ 독서 시간 통계'**
  String get historyTabReadingTimeStats;

  /// Label for total reading time
  ///
  /// In ko, this message translates to:
  /// **'총 독서 시간'**
  String get historyTabTotalReadingTime;

  /// Label for total reading sessions
  ///
  /// In ko, this message translates to:
  /// **'총 세션'**
  String get historyTabTotalSessions;

  /// Analysis title after completing a later reading attempt
  ///
  /// In ko, this message translates to:
  /// **'드디어 완독!'**
  String get historyTabAnalysisCompletedAfterAttemptsTitle;

  /// Completion analysis message after multiple attempts
  ///
  /// In ko, this message translates to:
  /// **'{attempt}번의 도전 끝에 완독에 성공했어요. 포기하지 않은 당신이 멋져요!'**
  String historyTabAnalysisCompletedAfterAttemptsMessage(int attempt);

  /// Analysis title after completing the first reading attempt
  ///
  /// In ko, this message translates to:
  /// **'완독 축하해요!'**
  String get historyTabAnalysisCompletedTitle;

  /// Analysis message after completing the first reading attempt
  ///
  /// In ko, this message translates to:
  /// **'목표를 달성했어요. 다음 책도 함께 읽어볼까요?'**
  String get historyTabAnalysisCompletedMessage;

  /// Analysis title for a later reading attempt past its target date
  ///
  /// In ko, this message translates to:
  /// **'이번엔 완주해봐요'**
  String get historyTabAnalysisPastDueRetryTitle;

  /// Past due analysis message for a retry
  ///
  /// In ko, this message translates to:
  /// **'{attempt}번째 도전이에요. 목표일을 재설정하고 끝까지 읽어볼까요?'**
  String historyTabAnalysisPastDueRetryMessage(int attempt);

  /// Analysis title for a first reading attempt past its target date
  ///
  /// In ko, this message translates to:
  /// **'목표일이 지났어요'**
  String get historyTabAnalysisPastDueTitle;

  /// Analysis message for a first reading attempt past its target date
  ///
  /// In ko, this message translates to:
  /// **'괜찮아요, 새 목표일을 설정하고 다시 시작해봐요!'**
  String get historyTabAnalysisPastDueMessage;

  /// Analysis title when reading is far ahead of plan
  ///
  /// In ko, this message translates to:
  /// **'놀라운 속도예요!'**
  String get historyTabAnalysisFarAheadTitle;

  /// Analysis message when reading is far ahead of plan
  ///
  /// In ko, this message translates to:
  /// **'예상보다 훨씬 빠르게 읽고 있어요. 이 페이스면 일찍 완독할 수 있겠어요!'**
  String get historyTabAnalysisFarAheadMessage;

  /// Analysis title when reading is ahead of plan
  ///
  /// In ko, this message translates to:
  /// **'순조롭게 진행 중!'**
  String get historyTabAnalysisAheadTitle;

  /// Analysis message when reading is ahead of plan
  ///
  /// In ko, this message translates to:
  /// **'계획보다 앞서가고 있어요. 이대로만 하면 목표 달성 확실해요!'**
  String get historyTabAnalysisAheadMessage;

  /// Analysis title when reading is on plan
  ///
  /// In ko, this message translates to:
  /// **'계획대로 진행 중'**
  String get historyTabAnalysisOnTrackTitle;

  /// Analysis message when reading is on plan
  ///
  /// In ko, this message translates to:
  /// **'꾸준히 읽고 있어요. 오늘도 조금씩 읽어볼까요?'**
  String get historyTabAnalysisOnTrackMessage;

  /// Analysis title when a later reading attempt is behind plan
  ///
  /// In ko, this message translates to:
  /// **'조금 더 속도를 내볼까요?'**
  String get historyTabAnalysisBehindRetryTitle;

  /// Analysis message when a later reading attempt is behind plan
  ///
  /// In ko, this message translates to:
  /// **'이번에는 꼭 완독해봐요. 매일 조금씩 더 읽으면 따라잡을 수 있어요!'**
  String get historyTabAnalysisBehindRetryMessage;

  /// Analysis title when a first reading attempt is behind plan
  ///
  /// In ko, this message translates to:
  /// **'조금 더 읽어볼까요?'**
  String get historyTabAnalysisBehindTitle;

  /// Analysis message when a first reading attempt is behind plan
  ///
  /// In ko, this message translates to:
  /// **'계획보다 살짝 뒤처졌어요. 오늘 조금 더 읽으면 따라잡을 수 있어요!'**
  String get historyTabAnalysisBehindMessage;

  /// Analysis title when a later reading attempt is far behind plan
  ///
  /// In ko, this message translates to:
  /// **'포기하지 마세요!'**
  String get historyTabAnalysisFarBehindRetryTitle;

  /// Far behind analysis message for a retry
  ///
  /// In ko, this message translates to:
  /// **'{attempt}번째 도전 중이에요. 목표일을 조정하거나 더 집중해서 읽어봐요!'**
  String historyTabAnalysisFarBehindRetryMessage(int attempt);

  /// Analysis title when a first reading attempt is far behind plan
  ///
  /// In ko, this message translates to:
  /// **'목표 재설정이 필요할 수도'**
  String get historyTabAnalysisFarBehindTitle;

  /// Analysis message when a first reading attempt is far behind plan
  ///
  /// In ko, this message translates to:
  /// **'현재 페이스로는 목표 달성이 어려워요. 목표일을 조정해볼까요?'**
  String get historyTabAnalysisFarBehindMessage;

  /// No description provided for @historyTabDailyRecords.
  ///
  /// In ko, this message translates to:
  /// **'일별 기록'**
  String get historyTabDailyRecords;

  /// No description provided for @historyTabCumulativeLabel.
  ///
  /// In ko, this message translates to:
  /// **'누적: {page}p'**
  String historyTabCumulativeLabel(int page);

  /// No description provided for @historyTabPagesUnit.
  ///
  /// In ko, this message translates to:
  /// **'페이지'**
  String get historyTabPagesUnit;

  /// No description provided for @daysRecorded.
  ///
  /// In ko, this message translates to:
  /// **'{days}일 기록됨'**
  String daysRecorded(int days);

  /// No description provided for @unitPages.
  ///
  /// In ko, this message translates to:
  /// **'페이지'**
  String get unitPages;

  /// No description provided for @bookListErrorNetworkCheck.
  ///
  /// In ko, this message translates to:
  /// **'네트워크 연결을 확인해주세요'**
  String get bookListErrorNetworkCheck;

  /// No description provided for @bookListCompletedIn.
  ///
  /// In ko, this message translates to:
  /// **'{days}일만에 완독'**
  String bookListCompletedIn(int days);

  /// No description provided for @bookListCompletedSameDay.
  ///
  /// In ko, this message translates to:
  /// **'당일 완독'**
  String get bookListCompletedSameDay;

  /// No description provided for @bookListAchievementRate.
  ///
  /// In ko, this message translates to:
  /// **'달성률 {rate}%'**
  String bookListAchievementRate(int rate);

  /// No description provided for @bookListCompletedDate.
  ///
  /// In ko, this message translates to:
  /// **'완독: {date}'**
  String bookListCompletedDate(String date);

  /// No description provided for @bookListUnknown.
  ///
  /// In ko, this message translates to:
  /// **'알 수 없음'**
  String get bookListUnknown;

  /// No description provided for @bookListPlannedStartDate.
  ///
  /// In ko, this message translates to:
  /// **'시작: {date}'**
  String bookListPlannedStartDate(String date);

  /// No description provided for @bookListUndetermined.
  ///
  /// In ko, this message translates to:
  /// **'시작일 미정'**
  String get bookListUndetermined;

  /// No description provided for @reviewReplaceConfirm.
  ///
  /// In ko, this message translates to:
  /// **'AI 초안으로 대체하시겠습니까?'**
  String get reviewReplaceConfirm;

  /// No description provided for @reviewReplaceButton.
  ///
  /// In ko, this message translates to:
  /// **'대체하기'**
  String get reviewReplaceButton;

  /// No description provided for @reviewAIDraftFailed.
  ///
  /// In ko, this message translates to:
  /// **'AI 초안 생성 실패'**
  String get reviewAIDraftFailed;

  /// No description provided for @reviewAIDraftError.
  ///
  /// In ko, this message translates to:
  /// **'AI 초안 생성 오류'**
  String get reviewAIDraftError;

  /// No description provided for @reviewSaveComplete.
  ///
  /// In ko, this message translates to:
  /// **'독후감 저장됨'**
  String get reviewSaveComplete;

  /// No description provided for @reviewExitConfirm.
  ///
  /// In ko, this message translates to:
  /// **'저장하지 않고 나가시겠습니까?'**
  String get reviewExitConfirm;

  /// No description provided for @reviewExitMessage.
  ///
  /// In ko, this message translates to:
  /// **'임시 저장됩니다'**
  String get reviewExitMessage;

  /// No description provided for @aiDraftGenerating.
  ///
  /// In ko, this message translates to:
  /// **'AI가 작성 중...'**
  String get aiDraftGenerating;

  /// No description provided for @aiDraftGenerate.
  ///
  /// In ko, this message translates to:
  /// **'AI 초안 생성'**
  String get aiDraftGenerate;

  /// No description provided for @reviewHint.
  ///
  /// In ko, this message translates to:
  /// **'책에 대한 생각을 적어보세요...'**
  String get reviewHint;

  /// No description provided for @bookstoreSelectTitle.
  ///
  /// In ko, this message translates to:
  /// **'서점 선택'**
  String get bookstoreSelectTitle;

  /// No description provided for @bookstoreAladdin.
  ///
  /// In ko, this message translates to:
  /// **'알라딘'**
  String get bookstoreAladdin;

  /// No description provided for @bookstoreKyobo.
  ///
  /// In ko, this message translates to:
  /// **'교보문고'**
  String get bookstoreKyobo;

  /// New bookstore search tab label
  ///
  /// In ko, this message translates to:
  /// **'서점 검색'**
  String get bookstoreTabNew;

  /// Used book search tab label
  ///
  /// In ko, this message translates to:
  /// **'중고 검색'**
  String get bookstoreTabUsed;

  /// Search suffix text
  ///
  /// In ko, this message translates to:
  /// **'검색'**
  String get bookstoreSearchSuffix;

  /// Aladin used books
  ///
  /// In ko, this message translates to:
  /// **'알라딘 중고'**
  String get bookstoreAladdinUsed;

  /// Aladin used book physical store
  ///
  /// In ko, this message translates to:
  /// **'알라딘 중고매장'**
  String get bookstoreAladdinUsedStore;

  /// Yes24 used books
  ///
  /// In ko, this message translates to:
  /// **'Yes24 중고'**
  String get bookstoreYes24Used;

  /// Snackbar message when book title is copied
  ///
  /// In ko, this message translates to:
  /// **'제목이 복사되었습니다'**
  String get bookInfoTitleCopied;

  /// Button to expand truncated book title
  ///
  /// In ko, this message translates to:
  /// **'펼치기'**
  String get bookInfoExpandTitle;

  /// Button to collapse expanded book title
  ///
  /// In ko, this message translates to:
  /// **'접기'**
  String get bookInfoCollapseTitle;

  /// No description provided for @expandedNavBackToDetail.
  ///
  /// In ko, this message translates to:
  /// **'상세로 돌아가기'**
  String get expandedNavBackToDetail;

  /// No description provided for @highlightEditTitle.
  ///
  /// In ko, this message translates to:
  /// **'하이라이트 수정'**
  String get highlightEditTitle;

  /// No description provided for @highlightEditDone.
  ///
  /// In ko, this message translates to:
  /// **'완료'**
  String get highlightEditDone;

  /// No description provided for @datePickerMonthJan.
  ///
  /// In ko, this message translates to:
  /// **'1월'**
  String get datePickerMonthJan;

  /// No description provided for @datePickerMonthFeb.
  ///
  /// In ko, this message translates to:
  /// **'2월'**
  String get datePickerMonthFeb;

  /// No description provided for @datePickerMonthMar.
  ///
  /// In ko, this message translates to:
  /// **'3월'**
  String get datePickerMonthMar;

  /// No description provided for @datePickerMonthApr.
  ///
  /// In ko, this message translates to:
  /// **'4월'**
  String get datePickerMonthApr;

  /// No description provided for @datePickerMonthMay.
  ///
  /// In ko, this message translates to:
  /// **'5월'**
  String get datePickerMonthMay;

  /// No description provided for @datePickerMonthJun.
  ///
  /// In ko, this message translates to:
  /// **'6월'**
  String get datePickerMonthJun;

  /// No description provided for @datePickerMonthJul.
  ///
  /// In ko, this message translates to:
  /// **'7월'**
  String get datePickerMonthJul;

  /// No description provided for @datePickerMonthAug.
  ///
  /// In ko, this message translates to:
  /// **'8월'**
  String get datePickerMonthAug;

  /// No description provided for @datePickerMonthSep.
  ///
  /// In ko, this message translates to:
  /// **'9월'**
  String get datePickerMonthSep;

  /// No description provided for @datePickerMonthOct.
  ///
  /// In ko, this message translates to:
  /// **'10월'**
  String get datePickerMonthOct;

  /// No description provided for @datePickerMonthNov.
  ///
  /// In ko, this message translates to:
  /// **'11월'**
  String get datePickerMonthNov;

  /// No description provided for @datePickerMonthDec.
  ///
  /// In ko, this message translates to:
  /// **'12월'**
  String get datePickerMonthDec;

  /// No description provided for @koreanDatePickerYear.
  ///
  /// In ko, this message translates to:
  /// **'년'**
  String get koreanDatePickerYear;

  /// No description provided for @koreanDatePickerMonth.
  ///
  /// In ko, this message translates to:
  /// **'월'**
  String get koreanDatePickerMonth;

  /// No description provided for @koreanDatePickerDay.
  ///
  /// In ko, this message translates to:
  /// **'일'**
  String get koreanDatePickerDay;

  /// No description provided for @recommendationViewDetail.
  ///
  /// In ko, this message translates to:
  /// **'상세 보기'**
  String get recommendationViewDetail;

  /// No description provided for @recommendationViewDetailSubtitle.
  ///
  /// In ko, this message translates to:
  /// **'도서 정보 확인'**
  String get recommendationViewDetailSubtitle;

  /// No description provided for @recommendationStartReading.
  ///
  /// In ko, this message translates to:
  /// **'독서 시작'**
  String get recommendationStartReading;

  /// No description provided for @recommendationStartReadingSubtitle.
  ///
  /// In ko, this message translates to:
  /// **'이 책으로 독서 시작'**
  String get recommendationStartReadingSubtitle;

  /// No description provided for @recommendationBookstoreSelect.
  ///
  /// In ko, this message translates to:
  /// **'서점 선택'**
  String get recommendationBookstoreSelect;

  /// No description provided for @aiFeaturesTitle.
  ///
  /// In ko, this message translates to:
  /// **'AI 기능'**
  String get aiFeaturesTitle;

  /// No description provided for @bookRecommendButton.
  ///
  /// In ko, this message translates to:
  /// **'도서 추천'**
  String get bookRecommendButton;

  /// No description provided for @homeViewAllBooksMessage.
  ///
  /// In ko, this message translates to:
  /// **'전체 도서 보기'**
  String get homeViewAllBooksMessage;

  /// No description provided for @homeViewReadingMessage.
  ///
  /// In ko, this message translates to:
  /// **'읽는 중인 도서만 보기'**
  String get homeViewReadingMessage;

  /// No description provided for @homeViewAllBooks.
  ///
  /// In ko, this message translates to:
  /// **'전체 보기'**
  String get homeViewAllBooks;

  /// No description provided for @homeViewReadingOnly.
  ///
  /// In ko, this message translates to:
  /// **'읽는 중만'**
  String get homeViewReadingOnly;

  /// No description provided for @myLibraryTabReading.
  ///
  /// In ko, this message translates to:
  /// **'읽는 중'**
  String get myLibraryTabReading;

  /// No description provided for @myLibraryTabReview.
  ///
  /// In ko, this message translates to:
  /// **'독후감'**
  String get myLibraryTabReview;

  /// No description provided for @myLibraryTabRecord.
  ///
  /// In ko, this message translates to:
  /// **'기록'**
  String get myLibraryTabRecord;

  /// No description provided for @myLibrarySearchHint.
  ///
  /// In ko, this message translates to:
  /// **'도서 검색...'**
  String get myLibrarySearchHint;

  /// No description provided for @myLibraryFilterAll.
  ///
  /// In ko, this message translates to:
  /// **'전체'**
  String get myLibraryFilterAll;

  /// No description provided for @myLibraryNoSearchResults.
  ///
  /// In ko, this message translates to:
  /// **'검색 결과 없음'**
  String get myLibraryNoSearchResults;

  /// No description provided for @myLibraryNoBooks.
  ///
  /// In ko, this message translates to:
  /// **'도서가 없습니다'**
  String get myLibraryNoBooks;

  /// No description provided for @myLibraryNoReviewBooks.
  ///
  /// In ko, this message translates to:
  /// **'독후감 도서 없음'**
  String get myLibraryNoReviewBooks;

  /// No description provided for @myLibraryNoRecords.
  ///
  /// In ko, this message translates to:
  /// **'기록 없음'**
  String get myLibraryNoRecords;

  /// No description provided for @myLibraryAiSearch.
  ///
  /// In ko, this message translates to:
  /// **'AI 검색'**
  String get myLibraryAiSearch;

  /// No description provided for @myLibraryFilterHighlight.
  ///
  /// In ko, this message translates to:
  /// **'하이라이트'**
  String get myLibraryFilterHighlight;

  /// No description provided for @myLibraryFilterMemo.
  ///
  /// In ko, this message translates to:
  /// **'메모'**
  String get myLibraryFilterMemo;

  /// No description provided for @myLibraryFilterPhoto.
  ///
  /// In ko, this message translates to:
  /// **'사진'**
  String get myLibraryFilterPhoto;

  /// No description provided for @onboardingTitle1.
  ///
  /// In ko, this message translates to:
  /// **'독서 기록하기'**
  String get onboardingTitle1;

  /// No description provided for @onboardingDescription1.
  ///
  /// In ko, this message translates to:
  /// **'매일 독서 목표를 세우고 진행 상황을 추적하세요'**
  String get onboardingDescription1;

  /// No description provided for @onboardingTitle2.
  ///
  /// In ko, this message translates to:
  /// **'인상적인 순간 저장'**
  String get onboardingTitle2;

  /// No description provided for @onboardingDescription2.
  ///
  /// In ko, this message translates to:
  /// **'책에서 하이라이트와 생각을 캡처하세요'**
  String get onboardingDescription2;

  /// No description provided for @onboardingTitle3.
  ///
  /// In ko, this message translates to:
  /// **'목표 달성하기'**
  String get onboardingTitle3;

  /// No description provided for @onboardingDescription3.
  ///
  /// In ko, this message translates to:
  /// **'책을 완독하고 성과를 축하하세요'**
  String get onboardingDescription3;

  /// 광고 요청 여부를 결정하는 연령 정책 설정
  ///
  /// In ko, this message translates to:
  /// **'연령 및 광고 설정'**
  String get agePolicyTitle;

  /// 연령 정책 설명
  ///
  /// In ko, this message translates to:
  /// **'연령대를 선택하세요. 이 설정은 이 기기에만 저장되며 광고 요청 여부를 결정합니다.'**
  String get agePolicyDescription;

  /// 14세 미만 연령 정책 선택지
  ///
  /// In ko, this message translates to:
  /// **'14세 미만'**
  String get agePolicyUnder14;

  /// 14세 미만 광고 정책 설명
  ///
  /// In ko, this message translates to:
  /// **'광고가 비활성화됩니다.'**
  String get agePolicyUnder14Description;

  /// 14세 이상 연령 정책 선택지
  ///
  /// In ko, this message translates to:
  /// **'14세 이상'**
  String get agePolicy14OrOlder;

  /// 14세 이상 광고 정책 설명
  ///
  /// In ko, this message translates to:
  /// **'동의 및 추적 권한을 확인한 뒤 광고를 요청할 수 있습니다.'**
  String get agePolicy14OrOlderDescription;

  /// 연령 정책 저장 실패
  ///
  /// In ko, this message translates to:
  /// **'연령 설정을 저장하지 못했습니다.'**
  String get agePolicySaveFailed;

  /// No description provided for @totalDaysFormat.
  ///
  /// In ko, this message translates to:
  /// **'총 {days}일'**
  String totalDaysFormat(int days);

  /// No description provided for @attemptOrdinal.
  ///
  /// In ko, this message translates to:
  /// **'{attempt}번째 도전'**
  String attemptOrdinal(int attempt);

  /// No description provided for @streakDaysAchieved.
  ///
  /// In ko, this message translates to:
  /// **'{days}일 연속 달성!'**
  String streakDaysAchieved(int days);

  /// No description provided for @pagesRemaining.
  ///
  /// In ko, this message translates to:
  /// **'{pages}페이지 남음'**
  String pagesRemaining(int pages);

  /// No description provided for @todayGoalWithPages.
  ///
  /// In ko, this message translates to:
  /// **'오늘 목표: {pages}p'**
  String todayGoalWithPages(int pages);

  /// No description provided for @pagesRemainingShort.
  ///
  /// In ko, this message translates to:
  /// **'{pages}p 남음'**
  String pagesRemainingShort(int pages);

  /// No description provided for @pagesRemainingWithDays.
  ///
  /// In ko, this message translates to:
  /// **' · D-{days}'**
  String pagesRemainingWithDays(int days);

  /// No description provided for @todayGoalChanged.
  ///
  /// In ko, this message translates to:
  /// **'오늘 목표가 {pages}p로 변경됨'**
  String todayGoalChanged(int pages);

  /// No description provided for @chartAiInsightTitle.
  ///
  /// In ko, this message translates to:
  /// **'AI 인사이트'**
  String get chartAiInsightTitle;

  /// No description provided for @chartAiInsightClearMemory.
  ///
  /// In ko, this message translates to:
  /// **'기억 삭제'**
  String get chartAiInsightClearMemory;

  /// No description provided for @chartAiInsightClearMemoryTitle.
  ///
  /// In ko, this message translates to:
  /// **'AI 기억을 삭제하시겠습니까?'**
  String get chartAiInsightClearMemoryTitle;

  /// No description provided for @chartAiInsightClearMemoryMessage.
  ///
  /// In ko, this message translates to:
  /// **'이전 분석이 삭제됩니다'**
  String get chartAiInsightClearMemoryMessage;

  /// No description provided for @chartAiInsightClearMemoryCancel.
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get chartAiInsightClearMemoryCancel;

  /// No description provided for @chartAiInsightClearMemoryConfirm.
  ///
  /// In ko, this message translates to:
  /// **'삭제'**
  String get chartAiInsightClearMemoryConfirm;

  /// No description provided for @chartAiInsightAnalyzing.
  ///
  /// In ko, this message translates to:
  /// **'독서 패턴을 분석하고 있어요...'**
  String get chartAiInsightAnalyzing;

  /// No description provided for @chartAiInsightUnknownError.
  ///
  /// In ko, this message translates to:
  /// **'알 수 없는 오류 발생'**
  String get chartAiInsightUnknownError;

  /// No description provided for @chartAiInsightRetry.
  ///
  /// In ko, this message translates to:
  /// **'다시 시도'**
  String get chartAiInsightRetry;

  /// No description provided for @chartAiInsightMinBooksRequired.
  ///
  /// In ko, this message translates to:
  /// **'AI 인사이트를 받으려면 책을 더 읽어보세요'**
  String get chartAiInsightMinBooksRequired;

  /// No description provided for @chartAiInsightMinBooksMessage.
  ///
  /// In ko, this message translates to:
  /// **'현재 완독한 책: {count}권'**
  String chartAiInsightMinBooksMessage(int count);

  /// No description provided for @chartAiInsightMinBooksHint.
  ///
  /// In ko, this message translates to:
  /// **'최소 3권, 권장 5권 이상'**
  String get chartAiInsightMinBooksHint;

  /// No description provided for @chartAiInsightSampleLabel.
  ///
  /// In ko, this message translates to:
  /// **'샘플'**
  String get chartAiInsightSampleLabel;

  /// No description provided for @chartAiInsightEmptyState.
  ///
  /// In ko, this message translates to:
  /// **'아래 버튼을 눌러 인사이트를 생성해보세요'**
  String get chartAiInsightEmptyState;

  /// No description provided for @chartAiInsightGenerateButton.
  ///
  /// In ko, this message translates to:
  /// **'분석하기'**
  String get chartAiInsightGenerateButton;

  /// No description provided for @chartAiInsightAlreadyAnalyzed.
  ///
  /// In ko, this message translates to:
  /// **'오늘 이미 분석했어요. 내일 다시 시도해주세요.'**
  String get chartAiInsightAlreadyAnalyzed;

  /// No description provided for @chartAnnualGoalTitle.
  ///
  /// In ko, this message translates to:
  /// **'{year}년 독서 목표'**
  String chartAnnualGoalTitle(int year);

  /// No description provided for @chartAnnualGoalAchieved.
  ///
  /// In ko, this message translates to:
  /// **'{count}권 완독!'**
  String chartAnnualGoalAchieved(int count);

  /// No description provided for @chartAnnualGoalRemaining.
  ///
  /// In ko, this message translates to:
  /// **'{count}권 남음'**
  String chartAnnualGoalRemaining(int count);

  /// No description provided for @chartAnnualGoalAchievedMessage.
  ///
  /// In ko, this message translates to:
  /// **'축하합니다! 목표를 달성했습니다!'**
  String get chartAnnualGoalAchievedMessage;

  /// No description provided for @chartAnnualGoalAheadMessage.
  ///
  /// In ko, this message translates to:
  /// **'{diff}권 앞서고 있습니다!'**
  String chartAnnualGoalAheadMessage(int diff);

  /// No description provided for @chartAnnualGoalMotivationMessage.
  ///
  /// In ko, this message translates to:
  /// **'목표 달성을 위해 계속 읽어주세요!'**
  String get chartAnnualGoalMotivationMessage;

  /// No description provided for @chartAnnualGoalSetGoal.
  ///
  /// In ko, this message translates to:
  /// **'목표 설정'**
  String get chartAnnualGoalSetGoal;

  /// No description provided for @chartAnnualGoalSetGoalMessage.
  ///
  /// In ko, this message translates to:
  /// **'연간 독서 목표를 설정하세요'**
  String get chartAnnualGoalSetGoalMessage;

  /// No description provided for @chartCompletionRateLabel.
  ///
  /// In ko, this message translates to:
  /// **'완독률'**
  String get chartCompletionRateLabel;

  /// No description provided for @chartCompletionRateBooks.
  ///
  /// In ko, this message translates to:
  /// **'{count}권'**
  String chartCompletionRateBooks(int count);

  /// No description provided for @chartAbandonRateLabel.
  ///
  /// In ko, this message translates to:
  /// **'포기율'**
  String get chartAbandonRateLabel;

  /// No description provided for @chartAbandonRateBooks.
  ///
  /// In ko, this message translates to:
  /// **'{count}권'**
  String chartAbandonRateBooks(int count);

  /// No description provided for @chartRetrySuccessRateLabel.
  ///
  /// In ko, this message translates to:
  /// **'재도전 성공률'**
  String get chartRetrySuccessRateLabel;

  /// No description provided for @chartRetrySuccessRateBooks.
  ///
  /// In ko, this message translates to:
  /// **'성공한 재도전'**
  String get chartRetrySuccessRateBooks;

  /// No description provided for @chartCompletionRateTitle.
  ///
  /// In ko, this message translates to:
  /// **'완독률'**
  String get chartCompletionRateTitle;

  /// No description provided for @chartCompletionRateSummaryStarted.
  ///
  /// In ko, this message translates to:
  /// **'시작함'**
  String get chartCompletionRateSummaryStarted;

  /// No description provided for @chartCompletionRateSummaryCompleted.
  ///
  /// In ko, this message translates to:
  /// **'완료함'**
  String get chartCompletionRateSummaryCompleted;

  /// No description provided for @chartCompletionRateSummaryInProgress.
  ///
  /// In ko, this message translates to:
  /// **'진행 중'**
  String get chartCompletionRateSummaryInProgress;

  /// No description provided for @chartCompletionRateSummaryAbandoned.
  ///
  /// In ko, this message translates to:
  /// **'포기함'**
  String get chartCompletionRateSummaryAbandoned;

  /// No description provided for @chartCompletionRateEmptyMessage.
  ///
  /// In ko, this message translates to:
  /// **'완독 데이터 없음'**
  String get chartCompletionRateEmptyMessage;

  /// No description provided for @chartCompletionRateEmptyHint.
  ///
  /// In ko, this message translates to:
  /// **'책을 완독하면 통계를 확인할 수 있습니다'**
  String get chartCompletionRateEmptyHint;

  /// No description provided for @chartGenreAnalysisTitle.
  ///
  /// In ko, this message translates to:
  /// **'장르 분석'**
  String get chartGenreAnalysisTitle;

  /// No description provided for @chartGenreAnalysisTotalCompleted.
  ///
  /// In ko, this message translates to:
  /// **'총 완독'**
  String get chartGenreAnalysisTotalCompleted;

  /// No description provided for @chartGenreAnalysisDiversity.
  ///
  /// In ko, this message translates to:
  /// **'장르 다양성'**
  String get chartGenreAnalysisDiversity;

  /// No description provided for @chartGenreAnalysisEmptyMessage.
  ///
  /// In ko, this message translates to:
  /// **'장르 데이터 없음'**
  String get chartGenreAnalysisEmptyMessage;

  /// No description provided for @chartGenreAnalysisEmptyHint.
  ///
  /// In ko, this message translates to:
  /// **'책을 완독하면 분석을 확인할 수 있습니다'**
  String get chartGenreAnalysisEmptyHint;

  /// No description provided for @chartHighlightStatsTitle.
  ///
  /// In ko, this message translates to:
  /// **'하이라이트 통계'**
  String get chartHighlightStatsTitle;

  /// No description provided for @chartHighlightStatsHighlights.
  ///
  /// In ko, this message translates to:
  /// **'하이라이트'**
  String get chartHighlightStatsHighlights;

  /// No description provided for @chartHighlightStatsMemos.
  ///
  /// In ko, this message translates to:
  /// **'메모'**
  String get chartHighlightStatsMemos;

  /// No description provided for @chartHighlightStatsPhotos.
  ///
  /// In ko, this message translates to:
  /// **'사진'**
  String get chartHighlightStatsPhotos;

  /// No description provided for @chartHighlightStatsByGenre.
  ///
  /// In ko, this message translates to:
  /// **'장르별'**
  String get chartHighlightStatsByGenre;

  /// No description provided for @chartHighlightStatsEmptyMessage.
  ///
  /// In ko, this message translates to:
  /// **'하이라이트 없음'**
  String get chartHighlightStatsEmptyMessage;

  /// No description provided for @chartHighlightStatsEmptyHint.
  ///
  /// In ko, this message translates to:
  /// **'독서 중 하이라이트를 추가해보세요'**
  String get chartHighlightStatsEmptyHint;

  /// No description provided for @chartMonthlyBooksTitle.
  ///
  /// In ko, this message translates to:
  /// **'{year}년 월별 도서'**
  String chartMonthlyBooksTitle(int year);

  /// No description provided for @chartMonthlyBooksThisMonth.
  ///
  /// In ko, this message translates to:
  /// **'이번 달'**
  String get chartMonthlyBooksThisMonth;

  /// No description provided for @chartMonthlyBooksLastMonth.
  ///
  /// In ko, this message translates to:
  /// **'지난 달'**
  String get chartMonthlyBooksLastMonth;

  /// No description provided for @chartMonthlyBooksChange.
  ///
  /// In ko, this message translates to:
  /// **'변화'**
  String get chartMonthlyBooksChange;

  /// No description provided for @chartMonthlyBooksCustomRange.
  ///
  /// In ko, this message translates to:
  /// **'직접 범위 설정'**
  String get chartMonthlyBooksCustomRange;

  /// No description provided for @chartBookStatusTitle.
  ///
  /// In ko, this message translates to:
  /// **'독서 현황'**
  String get chartBookStatusTitle;

  /// No description provided for @chartBookStatusAnnual.
  ///
  /// In ko, this message translates to:
  /// **'연간'**
  String get chartBookStatusAnnual;

  /// No description provided for @chartBookStatusMonthly.
  ///
  /// In ko, this message translates to:
  /// **'월간'**
  String get chartBookStatusMonthly;

  /// No description provided for @chartBookStatusWeekly.
  ///
  /// In ko, this message translates to:
  /// **'주간'**
  String get chartBookStatusWeekly;

  /// No description provided for @chartBookStatusCustom.
  ///
  /// In ko, this message translates to:
  /// **'기간 설정'**
  String get chartBookStatusCustom;

  /// No description provided for @chartBookStatusTotal.
  ///
  /// In ko, this message translates to:
  /// **'총 완독'**
  String get chartBookStatusTotal;

  /// No description provided for @chartBookStatusDays.
  ///
  /// In ko, this message translates to:
  /// **'완독일'**
  String get chartBookStatusDays;

  /// No description provided for @chartBookStatusMaxDay.
  ///
  /// In ko, this message translates to:
  /// **'최다'**
  String get chartBookStatusMaxDay;

  /// No description provided for @chartMonthlyBooksTooltip.
  ///
  /// In ko, this message translates to:
  /// **'{month}: {count}권'**
  String chartMonthlyBooksTooltip(int month, int count);

  /// No description provided for @chartReadingStreakTitle.
  ///
  /// In ko, this message translates to:
  /// **'{year}년 독서 활동'**
  String chartReadingStreakTitle(int year);

  /// No description provided for @chartReadingStreakDaysRead.
  ///
  /// In ko, this message translates to:
  /// **'읽은 날'**
  String get chartReadingStreakDaysRead;

  /// No description provided for @chartReadingStreakTotalPages.
  ///
  /// In ko, this message translates to:
  /// **'총 페이지'**
  String get chartReadingStreakTotalPages;

  /// No description provided for @chartReadingStreakDailyAverage.
  ///
  /// In ko, this message translates to:
  /// **'일 평균'**
  String get chartReadingStreakDailyAverage;

  /// No description provided for @chartReadingStreakTooltip.
  ///
  /// In ko, this message translates to:
  /// **'{month}/{day}: {pages}p'**
  String chartReadingStreakTooltip(int month, int day, int pages);

  /// No description provided for @chartReadingStreakMonthJan.
  ///
  /// In ko, this message translates to:
  /// **'1월'**
  String get chartReadingStreakMonthJan;

  /// No description provided for @chartReadingStreakMonthMar.
  ///
  /// In ko, this message translates to:
  /// **'3월'**
  String get chartReadingStreakMonthMar;

  /// No description provided for @chartReadingStreakMonthMay.
  ///
  /// In ko, this message translates to:
  /// **'5월'**
  String get chartReadingStreakMonthMay;

  /// No description provided for @chartReadingStreakMonthJul.
  ///
  /// In ko, this message translates to:
  /// **'7월'**
  String get chartReadingStreakMonthJul;

  /// No description provided for @chartReadingStreakMonthSep.
  ///
  /// In ko, this message translates to:
  /// **'9월'**
  String get chartReadingStreakMonthSep;

  /// No description provided for @chartReadingStreakMonthNov.
  ///
  /// In ko, this message translates to:
  /// **'11월'**
  String get chartReadingStreakMonthNov;

  /// No description provided for @chartReadingStreakLess.
  ///
  /// In ko, this message translates to:
  /// **'적음'**
  String get chartReadingStreakLess;

  /// No description provided for @chartReadingStreakMore.
  ///
  /// In ko, this message translates to:
  /// **'많음'**
  String get chartReadingStreakMore;

  /// No description provided for @chartErrorLoadFailed.
  ///
  /// In ko, this message translates to:
  /// **'차트 로딩 실패'**
  String get chartErrorLoadFailed;

  /// No description provided for @chartErrorRetry.
  ///
  /// In ko, this message translates to:
  /// **'다시 시도'**
  String get chartErrorRetry;

  /// No description provided for @chartAiInsight.
  ///
  /// In ko, this message translates to:
  /// **'AI 인사이트'**
  String get chartAiInsight;

  /// No description provided for @chartCompletionRate.
  ///
  /// In ko, this message translates to:
  /// **'완독률'**
  String get chartCompletionRate;

  /// No description provided for @chartRecordsHighlights.
  ///
  /// In ko, this message translates to:
  /// **'기록 & 하이라이트'**
  String get chartRecordsHighlights;

  /// No description provided for @chartGenreAnalysis.
  ///
  /// In ko, this message translates to:
  /// **'장르 분석'**
  String get chartGenreAnalysis;

  /// No description provided for @chartReadingStats.
  ///
  /// In ko, this message translates to:
  /// **'독서 통계'**
  String get chartReadingStats;

  /// No description provided for @chartTotalPages.
  ///
  /// In ko, this message translates to:
  /// **'총 페이지'**
  String get chartTotalPages;

  /// No description provided for @chartDailyAvgPages.
  ///
  /// In ko, this message translates to:
  /// **'일 평균'**
  String get chartDailyAvgPages;

  /// No description provided for @chartMaxDaily.
  ///
  /// In ko, this message translates to:
  /// **'최대 일일'**
  String get chartMaxDaily;

  /// No description provided for @chartConsecutiveDays.
  ///
  /// In ko, this message translates to:
  /// **'연속 일수'**
  String get chartConsecutiveDays;

  /// No description provided for @chartMinDaily.
  ///
  /// In ko, this message translates to:
  /// **'최소 일일'**
  String get chartMinDaily;

  /// No description provided for @chartTodayGoal.
  ///
  /// In ko, this message translates to:
  /// **'오늘 목표'**
  String get chartTodayGoal;

  /// Label for overall reading progress bar on book list card
  ///
  /// In ko, this message translates to:
  /// **'전체 진행'**
  String get bookListCardOverallProgress;

  /// No description provided for @chartDailyPages.
  ///
  /// In ko, this message translates to:
  /// **'일일 페이지'**
  String get chartDailyPages;

  /// No description provided for @chartCumulativePages.
  ///
  /// In ko, this message translates to:
  /// **'누적 페이지'**
  String get chartCumulativePages;

  /// No description provided for @chartDailyReadPages.
  ///
  /// In ko, this message translates to:
  /// **'일별 읽은 페이지'**
  String get chartDailyReadPages;

  /// No description provided for @chartReadingProgress.
  ///
  /// In ko, this message translates to:
  /// **'독서 진행'**
  String get chartReadingProgress;

  /// No description provided for @chartNoData.
  ///
  /// In ko, this message translates to:
  /// **'데이터 없음'**
  String get chartNoData;

  /// No description provided for @chartNoReadingRecords.
  ///
  /// In ko, this message translates to:
  /// **'독서 기록 없음'**
  String get chartNoReadingRecords;

  /// No description provided for @readingProgressTitle.
  ///
  /// In ko, this message translates to:
  /// **'독서 진행'**
  String get readingProgressTitle;

  /// No description provided for @readingProgressLoadFailed.
  ///
  /// In ko, this message translates to:
  /// **'진행 로딩 실패'**
  String get readingProgressLoadFailed;

  /// No description provided for @readingProgressNoRecords.
  ///
  /// In ko, this message translates to:
  /// **'진행 기록 없음'**
  String get readingProgressNoRecords;

  /// No description provided for @readingGoalSheetTitle.
  ///
  /// In ko, this message translates to:
  /// **'{year}년 독서 목표'**
  String readingGoalSheetTitle(int year);

  /// No description provided for @readingGoalSheetQuestion.
  ///
  /// In ko, this message translates to:
  /// **'몇 권의 책을 읽고 싶으신가요?'**
  String get readingGoalSheetQuestion;

  /// No description provided for @readingGoalSheetRecommended.
  ///
  /// In ko, this message translates to:
  /// **'추천'**
  String get readingGoalSheetRecommended;

  /// No description provided for @readingGoalSheetBooks.
  ///
  /// In ko, this message translates to:
  /// **'권'**
  String get readingGoalSheetBooks;

  /// No description provided for @readingGoalSheetCustom.
  ///
  /// In ko, this message translates to:
  /// **'직접 입력'**
  String get readingGoalSheetCustom;

  /// No description provided for @readingGoalSheetHint.
  ///
  /// In ko, this message translates to:
  /// **'숫자 입력'**
  String get readingGoalSheetHint;

  /// No description provided for @readingGoalSheetCancel.
  ///
  /// In ko, this message translates to:
  /// **'취소'**
  String get readingGoalSheetCancel;

  /// No description provided for @readingGoalSheetUpdate.
  ///
  /// In ko, this message translates to:
  /// **'업데이트'**
  String get readingGoalSheetUpdate;

  /// No description provided for @readingGoalSheetSet.
  ///
  /// In ko, this message translates to:
  /// **'목표 설정'**
  String get readingGoalSheetSet;

  /// No description provided for @readingGoalSheetBooksPerMonth.
  ///
  /// In ko, this message translates to:
  /// **'월 {books}권'**
  String readingGoalSheetBooksPerMonth(String books);

  /// No description provided for @readingGoalSheetMotivation1.
  ///
  /// In ko, this message translates to:
  /// **'좋은 시작이에요!'**
  String get readingGoalSheetMotivation1;

  /// No description provided for @readingGoalSheetMotivation2.
  ///
  /// In ko, this message translates to:
  /// **'좋은 페이스!'**
  String get readingGoalSheetMotivation2;

  /// No description provided for @readingGoalSheetMotivation3.
  ///
  /// In ko, this message translates to:
  /// **'야심찬 독서가!'**
  String get readingGoalSheetMotivation3;

  /// No description provided for @readingGoalSheetMotivation4.
  ///
  /// In ko, this message translates to:
  /// **'도서 매니아!'**
  String get readingGoalSheetMotivation4;

  /// No description provided for @readingGoalSheetMotivation5.
  ///
  /// In ko, this message translates to:
  /// **'독서 챔피언!'**
  String get readingGoalSheetMotivation5;

  /// No description provided for @readingStartPriority.
  ///
  /// In ko, this message translates to:
  /// **'우선순위'**
  String get readingStartPriority;

  /// No description provided for @readingStartAiRecommendation.
  ///
  /// In ko, this message translates to:
  /// **'AI 추천'**
  String get readingStartAiRecommendation;

  /// No description provided for @readingStartAiRecommendationDesc.
  ///
  /// In ko, this message translates to:
  /// **'{userName}님의 독서 패턴을 기반으로 추천하는 도서'**
  String readingStartAiRecommendationDesc(String userName);

  /// No description provided for @readingStartConfirm.
  ///
  /// In ko, this message translates to:
  /// **'확인'**
  String get readingStartConfirm;

  /// No description provided for @readingStartPages.
  ///
  /// In ko, this message translates to:
  /// **'{pages}페이지'**
  String readingStartPages(int pages);

  /// No description provided for @readingStartPlannedDate.
  ///
  /// In ko, this message translates to:
  /// **'시작 예정일'**
  String get readingStartPlannedDate;

  /// No description provided for @readingStartToday.
  ///
  /// In ko, this message translates to:
  /// **'오늘'**
  String get readingStartToday;

  /// No description provided for @readingStartTargetDate.
  ///
  /// In ko, this message translates to:
  /// **'목표일'**
  String get readingStartTargetDate;

  /// No description provided for @readingStartTargetDateNote.
  ///
  /// In ko, this message translates to:
  /// **'목표일은 나중에 변경할 수 있습니다'**
  String get readingStartTargetDateNote;

  /// No description provided for @readingStartSaveError.
  ///
  /// In ko, this message translates to:
  /// **'저장 실패'**
  String get readingStartSaveError;

  /// No description provided for @readingStartReserve.
  ///
  /// In ko, this message translates to:
  /// **'예약'**
  String get readingStartReserve;

  /// No description provided for @readingStartBegin.
  ///
  /// In ko, this message translates to:
  /// **'시작'**
  String get readingStartBegin;

  /// No description provided for @scheduleTargetDays.
  ///
  /// In ko, this message translates to:
  /// **'목표 일수'**
  String get scheduleTargetDays;

  /// No description provided for @scheduleTargetDaysValue.
  ///
  /// In ko, this message translates to:
  /// **'{days}일'**
  String scheduleTargetDaysValue(int days);

  /// No description provided for @scheduleDailyGoal.
  ///
  /// In ko, this message translates to:
  /// **'일일 목표'**
  String get scheduleDailyGoal;

  /// No description provided for @readingStatusLabel.
  ///
  /// In ko, this message translates to:
  /// **'독서 상태'**
  String get readingStatusLabel;

  /// No description provided for @readingStatusPlanned.
  ///
  /// In ko, this message translates to:
  /// **'읽을 예정'**
  String get readingStatusPlanned;

  /// No description provided for @readingStatusStartNow.
  ///
  /// In ko, this message translates to:
  /// **'지금 시작'**
  String get readingStatusStartNow;

  /// No description provided for @recallSearchAllRecords.
  ///
  /// In ko, this message translates to:
  /// **'전체 기록 검색'**
  String get recallSearchAllRecords;

  /// No description provided for @recallSearchingAllBooks.
  ///
  /// In ko, this message translates to:
  /// **'모든 책에서 검색 중...'**
  String get recallSearchingAllBooks;

  /// No description provided for @recallSearchAllReadingRecords.
  ///
  /// In ko, this message translates to:
  /// **'모든 독서 기록 검색'**
  String get recallSearchAllReadingRecords;

  /// No description provided for @recallAiFindsScatteredRecords.
  ///
  /// In ko, this message translates to:
  /// **'AI가 여러 책에서 흩어진 기록을 찾습니다'**
  String get recallAiFindsScatteredRecords;

  /// No description provided for @recallAiAnswer.
  ///
  /// In ko, this message translates to:
  /// **'AI 답변'**
  String get recallAiAnswer;

  /// No description provided for @recallReferencedRecords.
  ///
  /// In ko, this message translates to:
  /// **'참조된 기록'**
  String get recallReferencedRecords;

  /// No description provided for @recallMoreBooks.
  ///
  /// In ko, this message translates to:
  /// **'{count}권 더 보기'**
  String recallMoreBooks(int count);

  /// No description provided for @recallRecordCount.
  ///
  /// In ko, this message translates to:
  /// **'{count}개 기록'**
  String recallRecordCount(int count);

  /// No description provided for @recallSearchMyRecords.
  ///
  /// In ko, this message translates to:
  /// **'내 기록 검색'**
  String get recallSearchMyRecords;

  /// No description provided for @recallSearchingYourRecords.
  ///
  /// In ko, this message translates to:
  /// **'기록 검색 중...'**
  String get recallSearchingYourRecords;

  /// No description provided for @recallSuggestedQuestion1.
  ///
  /// In ko, this message translates to:
  /// **'핵심 내용은 무엇이었나요?'**
  String get recallSuggestedQuestion1;

  /// No description provided for @recallSuggestedQuestion2.
  ///
  /// In ko, this message translates to:
  /// **'습관에 대해 뭐라고 했나요?'**
  String get recallSuggestedQuestion2;

  /// No description provided for @recallSuggestedQuestion3.
  ///
  /// In ko, this message translates to:
  /// **'인상적인 문구가 있나요?'**
  String get recallSuggestedQuestion3;

  /// No description provided for @recallSuggestedQuestion4.
  ///
  /// In ko, this message translates to:
  /// **'가장 영감을 준 것은?'**
  String get recallSuggestedQuestion4;

  /// No description provided for @recallSearchCurious.
  ///
  /// In ko, this message translates to:
  /// **'궁금한 내용을 검색해보세요'**
  String get recallSearchCurious;

  /// No description provided for @recallFindInRecords.
  ///
  /// In ko, this message translates to:
  /// **'하이라이트, 메모, 사진에서 찾기'**
  String get recallFindInRecords;

  /// No description provided for @recallCopy.
  ///
  /// In ko, this message translates to:
  /// **'복사'**
  String get recallCopy;

  /// No description provided for @durationSeconds.
  ///
  /// In ko, this message translates to:
  /// **'{seconds}초'**
  String durationSeconds(int seconds);

  /// No description provided for @durationMinutes.
  ///
  /// In ko, this message translates to:
  /// **'{minutes}분'**
  String durationMinutes(int minutes);

  /// No description provided for @durationHours.
  ///
  /// In ko, this message translates to:
  /// **'{hours}시간'**
  String durationHours(int hours);

  /// No description provided for @durationHoursMinutes.
  ///
  /// In ko, this message translates to:
  /// **'{hours}시간 {minutes}분'**
  String durationHoursMinutes(int hours, int minutes);

  /// No description provided for @historyDateTimeFormat.
  ///
  /// In ko, this message translates to:
  /// **'{year}년 {month}월 {day}일 {hour}시 {minute}분'**
  String historyDateTimeFormat(
    int year,
    int month,
    int day,
    int hour,
    int minute,
  );

  /// Email invalid or already registered error
  ///
  /// In ko, this message translates to:
  /// **'이메일 주소가 유효하지 않거나 이미 등록된 이메일입니다.'**
  String get loginErrorEmailInvalid;

  /// Resend verification email button
  ///
  /// In ko, this message translates to:
  /// **'인증 이메일 재전송'**
  String get loginResendVerification;

  /// Resend verification email success message
  ///
  /// In ko, this message translates to:
  /// **'인증 이메일이 재전송되었습니다. 이메일을 확인해주세요.'**
  String get loginResendVerificationSuccess;

  /// Resend verification email cooldown message
  ///
  /// In ko, this message translates to:
  /// **'잠시 후 다시 시도해주세요.'**
  String get loginResendVerificationCooldown;

  /// Email rate limit exceeded error
  ///
  /// In ko, this message translates to:
  /// **'이메일 전송 한도를 초과했습니다. 잠시 후 다시 시도해주세요.'**
  String get loginErrorEmailRateLimit;

  /// Signup with existing email error message
  ///
  /// In ko, this message translates to:
  /// **'이미 등록된 이메일입니다. 로그인을 시도해주세요.'**
  String get loginSignupExistingEmail;

  /// No description provided for @bookInfoViewButton.
  ///
  /// In ko, this message translates to:
  /// **'책 정보 보기'**
  String get bookInfoViewButton;

  /// No description provided for @bookInfoSheetTitle.
  ///
  /// In ko, this message translates to:
  /// **'도서 상세 정보'**
  String get bookInfoSheetTitle;

  /// No description provided for @bookInfoTabDescription.
  ///
  /// In ko, this message translates to:
  /// **'줄거리'**
  String get bookInfoTabDescription;

  /// No description provided for @bookInfoTabDetail.
  ///
  /// In ko, this message translates to:
  /// **'기본정보'**
  String get bookInfoTabDetail;

  /// No description provided for @bookInfoNoDescription.
  ///
  /// In ko, this message translates to:
  /// **'줄거리 정보가 없습니다'**
  String get bookInfoNoDescription;

  /// No description provided for @bookInfoNoDetail.
  ///
  /// In ko, this message translates to:
  /// **'기본 정보가 없습니다'**
  String get bookInfoNoDetail;

  /// No description provided for @bookInfoNoIsbn.
  ///
  /// In ko, this message translates to:
  /// **'ISBN 정보가 없어 상세 정보를 불러올 수 없습니다'**
  String get bookInfoNoIsbn;

  /// No description provided for @bookInfoPublisher.
  ///
  /// In ko, this message translates to:
  /// **'출판사'**
  String get bookInfoPublisher;

  /// No description provided for @bookInfoIsbn.
  ///
  /// In ko, this message translates to:
  /// **'ISBN'**
  String get bookInfoIsbn;

  /// No description provided for @bookInfoPageCount.
  ///
  /// In ko, this message translates to:
  /// **'페이지'**
  String get bookInfoPageCount;

  /// Price label in book info sheet
  ///
  /// In ko, this message translates to:
  /// **'가격'**
  String get bookInfoPrice;

  /// No description provided for @bookInfoGenre.
  ///
  /// In ko, this message translates to:
  /// **'장르'**
  String get bookInfoGenre;

  /// No description provided for @bookInfoViewInBookstore.
  ///
  /// In ko, this message translates to:
  /// **'서점에서 보기'**
  String get bookInfoViewInBookstore;

  /// Account section in my page
  ///
  /// In ko, this message translates to:
  /// **'계정'**
  String get myPageAccountSection;

  /// Announcements in my page
  ///
  /// In ko, this message translates to:
  /// **'공지사항'**
  String get myPageAnnouncements;

  /// Change password in my page
  ///
  /// In ko, this message translates to:
  /// **'비밀번호 변경'**
  String get myPageChangePassword;

  /// Change password screen title
  ///
  /// In ko, this message translates to:
  /// **'비밀번호 변경'**
  String get myPageChangePasswordTitle;

  /// Confirm password field
  ///
  /// In ko, this message translates to:
  /// **'비밀번호 확인'**
  String get myPageConfirmPassword;

  /// Current password field
  ///
  /// In ko, this message translates to:
  /// **'현재 비밀번호'**
  String get myPageCurrentPassword;

  /// Current password required error
  ///
  /// In ko, this message translates to:
  /// **'현재 비밀번호를 입력해주세요'**
  String get myPageCurrentPasswordRequired;

  /// Info section in my page
  ///
  /// In ko, this message translates to:
  /// **'정보'**
  String get myPageInfoSection;

  /// Logout and delete account in my page
  ///
  /// In ko, this message translates to:
  /// **'로그아웃 | 회원탈퇴'**
  String get myPageLogoutAndDelete;

  /// New password field
  ///
  /// In ko, this message translates to:
  /// **'새 비밀번호'**
  String get myPageNewPassword;

  /// Announcements notification setting
  ///
  /// In ko, this message translates to:
  /// **'공지사항 알림'**
  String get myPageNotificationAnnouncements;

  /// Notification categories in my page
  ///
  /// In ko, this message translates to:
  /// **'알림 설정'**
  String get myPageNotificationCategories;

  /// Daily reading reminder notification
  ///
  /// In ko, this message translates to:
  /// **'매일 독서 리마인드'**
  String get myPageNotificationDailyReminder;

  /// Goal alarm notification setting
  ///
  /// In ko, this message translates to:
  /// **'독서 목표 알람'**
  String get myPageNotificationGoalAlarm;

  /// Event nudge notification setting
  ///
  /// In ko, this message translates to:
  /// **'이벤트 넛지 알림'**
  String get myPageNotificationEventNudge;

  /// Goal alarm notification subtitle with time
  ///
  /// In ko, this message translates to:
  /// **'매일 {time}에 독서 현황 확인'**
  String myPageNotificationGoalAlarmSubtitle(String time);

  /// Password changed success message
  ///
  /// In ko, this message translates to:
  /// **'비밀번호가 변경되었습니다'**
  String get myPagePasswordChanged;

  /// Password change failed message
  ///
  /// In ko, this message translates to:
  /// **'비밀번호 변경에 실패했습니다'**
  String get myPagePasswordChangeFailed;

  /// Password mismatch error
  ///
  /// In ko, this message translates to:
  /// **'비밀번호가 일치하지 않습니다'**
  String get myPagePasswordMismatch;

  /// Password too short error
  ///
  /// In ko, this message translates to:
  /// **'비밀번호는 6자 이상이어야 합니다'**
  String get myPagePasswordTooShort;

  /// Password change failed with detail
  ///
  /// In ko, this message translates to:
  /// **'비밀번호 변경 실패: {error}'**
  String myPagePasswordChangeErrorDetail(String error);

  /// Wrong current password error
  ///
  /// In ko, this message translates to:
  /// **'현재 비밀번호가 올바르지 않습니다'**
  String get myPageWrongCurrentPassword;

  /// Terms and policy in my page
  ///
  /// In ko, this message translates to:
  /// **'약관 및 정책'**
  String get myPageTermsAndPolicy;

  /// Terms of service in my page
  ///
  /// In ko, this message translates to:
  /// **'이용약관'**
  String get myPageTermsOfService;

  /// Privacy policy in my page
  ///
  /// In ko, this message translates to:
  /// **'개인정보처리방침'**
  String get myPagePrivacyPolicy;

  /// Advertising consent privacy options in my page
  ///
  /// In ko, this message translates to:
  /// **'광고 개인정보 설정'**
  String get myPageAdPrivacyOptions;

  /// Version in my page
  ///
  /// In ko, this message translates to:
  /// **'버전'**
  String get myPageVersion;

  /// Planned start date label in book detail
  ///
  /// In ko, this message translates to:
  /// **'독서 시작 예정'**
  String get bookDetailPlannedStart;

  /// To be determined text when no planned date
  ///
  /// In ko, this message translates to:
  /// **'미정'**
  String get bookDetailTbd;

  /// Subtitle for write review button
  ///
  /// In ko, this message translates to:
  /// **'생각을 기록해보세요'**
  String get bookDetailRecordThoughts;

  /// Subtitle for edit review button
  ///
  /// In ko, this message translates to:
  /// **'작성한 독후감을 확인해보세요'**
  String get bookDetailReviewYourWritten;

  /// Resume reading button text for will_retry books
  ///
  /// In ko, this message translates to:
  /// **'독서 재개하기'**
  String get bookDetailResumeReading;

  /// Attempt count for resumed reading
  ///
  /// In ko, this message translates to:
  /// **'{count}번째 도전'**
  String bookDetailAttemptCount(int count);

  /// Subtitle for continue reading button
  ///
  /// In ko, this message translates to:
  /// **'독서 목표를 달성해보세요!'**
  String get bookDetailAchieveGoal;

  /// Snackbar message after saving
  ///
  /// In ko, this message translates to:
  /// **'저장되었습니다'**
  String get bookDetailSaved;

  /// Snackbar message after pausing reading
  ///
  /// In ko, this message translates to:
  /// **'독서가 일시정지되었습니다'**
  String get bookDetailReadingPaused;

  /// Snackbar message after deleting book
  ///
  /// In ko, this message translates to:
  /// **'삭제되었습니다'**
  String get bookDetailDeleted;

  /// Snackbar when new reading attempt starts
  ///
  /// In ko, this message translates to:
  /// **'{count}번째 도전 시작!'**
  String bookDetailAttemptStarted(int count);

  /// Generic save error message in upload dialog
  ///
  /// In ko, this message translates to:
  /// **'저장 중 오류가 발생했습니다.\n다시 시도해주세요.'**
  String get bookDetailSaveError;

  /// Authentication required message for memorable page actions
  ///
  /// In ko, this message translates to:
  /// **'계속하려면 로그인해주세요.'**
  String get bookDetailLoginRequired;

  /// Memorable page image load failure message
  ///
  /// In ko, this message translates to:
  /// **'기억에 남는 페이지를 불러오지 못했습니다.\n다시 시도해주세요.'**
  String get bookDetailImageLoadFailed;

  /// Memorable page image missing message
  ///
  /// In ko, this message translates to:
  /// **'이 기록에는 연결된 이미지가 없습니다.'**
  String get bookDetailImageMissing;

  /// Memorable page image upload failure message
  ///
  /// In ko, this message translates to:
  /// **'기억에 남는 페이지를 업로드하지 못했습니다.\n다시 시도해주세요.'**
  String get bookDetailImageUploadFailed;

  /// Memorable page image deletion failure message
  ///
  /// In ko, this message translates to:
  /// **'기억에 남는 페이지를 삭제하지 못했습니다.\n다시 시도해주세요.'**
  String get bookDetailImageDeleteFailed;

  /// Memorable page extracted text save failure message
  ///
  /// In ko, this message translates to:
  /// **'추출한 텍스트를 저장하지 못했습니다.\n다시 시도해주세요.'**
  String get bookDetailTextSaveFailed;

  /// Memorable page image replacement failure message
  ///
  /// In ko, this message translates to:
  /// **'이미지를 교체하지 못했습니다.\n다시 시도해주세요.'**
  String get bookDetailImageReplaceFailed;

  /// Snackbar message when paywall cannot be presented
  ///
  /// In ko, this message translates to:
  /// **'구독 서비스를 현재 이용할 수 없습니다.'**
  String get subscriptionUnavailable;

  /// Snackbar message when the reading limit blocks book registration and the paywall cannot be presented
  ///
  /// In ko, this message translates to:
  /// **'무료 사용자는 동시에 3권까지 독서 중으로 등록할 수 있습니다.\n구독 화면을 열 수 없어 Pro 업그레이드를 진행하지 못했습니다. 잠시 후 다시 시도하거나 기존 책을 완독/중단해 주세요.'**
  String get subscriptionUnavailableDuringBookLimit;

  /// Error when new password is same as old
  ///
  /// In ko, this message translates to:
  /// **'새 비밀번호는 기존 비밀번호와 달라야 합니다'**
  String get myPagePasswordSameAsOld;

  /// Password recovery screen title
  ///
  /// In ko, this message translates to:
  /// **'새 비밀번호 설정'**
  String get passwordRecoveryTitle;

  /// Password recovery screen description
  ///
  /// In ko, this message translates to:
  /// **'사용하실 새 비밀번호를 입력해주세요'**
  String get passwordRecoveryDescription;

  /// New password field label
  ///
  /// In ko, this message translates to:
  /// **'새 비밀번호'**
  String get passwordRecoveryNewPassword;

  /// Confirm password field label
  ///
  /// In ko, this message translates to:
  /// **'새 비밀번호 확인'**
  String get passwordRecoveryConfirmPassword;

  /// Password recovery submit button
  ///
  /// In ko, this message translates to:
  /// **'비밀번호 변경'**
  String get passwordRecoveryButton;

  /// Password recovery success message
  ///
  /// In ko, this message translates to:
  /// **'비밀번호가 성공적으로 변경되었습니다. 새로운 비밀번호로 로그인해주세요.'**
  String get passwordRecoverySuccess;

  /// Password recovery failed message
  ///
  /// In ko, this message translates to:
  /// **'비밀번호 변경에 실패했습니다'**
  String get passwordRecoveryFailed;

  /// Share book card button tooltip
  ///
  /// In ko, this message translates to:
  /// **'독서 카드 공유'**
  String get shareBookCard;

  /// Error message when share fails
  ///
  /// In ko, this message translates to:
  /// **'공유 중 오류가 발생했습니다'**
  String get shareBookCardError;

  /// Reading status label on share card
  ///
  /// In ko, this message translates to:
  /// **'독서 중'**
  String get shareStatusReading;

  /// Completed status label on share card
  ///
  /// In ko, this message translates to:
  /// **'완독'**
  String get shareStatusCompleted;

  /// Planned status label on share card
  ///
  /// In ko, this message translates to:
  /// **'읽을 예정'**
  String get shareStatusPlanned;

  /// Will retry status label on share card
  ///
  /// In ko, this message translates to:
  /// **'다시 도전'**
  String get shareStatusWillRetry;

  /// Brand name shown in shared cards
  ///
  /// In ko, this message translates to:
  /// **'북골라스'**
  String get shareBrandName;

  /// Title shown on the reading stats share card
  ///
  /// In ko, this message translates to:
  /// **'나의 독서 기록'**
  String get shareReadingRecordTitle;

  /// Label for the goal completion rate on the stats share card
  ///
  /// In ko, this message translates to:
  /// **'목표 달성률'**
  String get shareGoalAchievement;

  /// Label for the top genres row on the stats share card
  ///
  /// In ko, this message translates to:
  /// **'많이 읽은 장르'**
  String get shareMostReadGenres;

  /// Label for completed books stat on the stats share card
  ///
  /// In ko, this message translates to:
  /// **'완독한 책'**
  String get shareCompletedBooksLabel;

  /// Label for the records stat on shared cards
  ///
  /// In ko, this message translates to:
  /// **'기록'**
  String get shareRecordsLabel;

  /// Label for the photos stat on the stats share card
  ///
  /// In ko, this message translates to:
  /// **'사진'**
  String get sharePhotosLabel;

  /// Short stat text for the reading start date on the book share card
  ///
  /// In ko, this message translates to:
  /// **'{date} 시작'**
  String shareStartedOn(Object date);

  /// Short stat text for how many days it took to complete a book on the book share card
  ///
  /// In ko, this message translates to:
  /// **'{days}일 완독'**
  String shareCompletedInDays(int days);

  /// Short stat text for the number of highlights or records on the book share card
  ///
  /// In ko, this message translates to:
  /// **'{count} 기록'**
  String shareHighlightCount(int count);

  /// Deadline text shown on an in-progress book share card
  ///
  /// In ko, this message translates to:
  /// **'마감 {date}'**
  String shareDeadline(Object date);

  /// Planned start date shown on the book share card
  ///
  /// In ko, this message translates to:
  /// **'{date} 시작 예정'**
  String sharePlannedStart(Object date);

  /// Retry attempt count shown on the book share card
  ///
  /// In ko, this message translates to:
  /// **'{count}번째 도전'**
  String shareRetryCount(int count);

  /// Current and total pages shown on the book share card
  ///
  /// In ko, this message translates to:
  /// **'{current} / {total}쪽'**
  String shareCurrentPages(int current, int total);

  /// Page count shown on the book share card
  ///
  /// In ko, this message translates to:
  /// **'{pages}쪽'**
  String sharePages(int pages);

  /// Heading for the selected note content on the book share card
  ///
  /// In ko, this message translates to:
  /// **'이 책에서 남긴 기록'**
  String get shareNoteHeading;

  /// Remaining page count shown on an in-progress book share card
  ///
  /// In ko, this message translates to:
  /// **'{pages}쪽 남음'**
  String shareRemainingPages(int pages);

  /// Days remaining until the reading deadline
  ///
  /// In ko, this message translates to:
  /// **'{days}일 남음'**
  String shareDaysLeft(int days);

  /// Days elapsed after the reading deadline
  ///
  /// In ko, this message translates to:
  /// **'{days}일 지남'**
  String shareDaysOverdue(int days);

  /// Title for the book share composition sheet
  ///
  /// In ko, this message translates to:
  /// **'공유 카드 꾸미기'**
  String get shareComposerTitle;

  /// Section title for selecting notes in the book share composition sheet
  ///
  /// In ko, this message translates to:
  /// **'내 기록에서 선택'**
  String get shareComposerNotesTitle;

  /// Empty state when no notes are available for the share card
  ///
  /// In ko, this message translates to:
  /// **'저장된 기록이 없어 직접 입력할 수 있어요.'**
  String get shareComposerNoNotes;

  /// Label for the editable note text used on the share card
  ///
  /// In ko, this message translates to:
  /// **'공유할 노트'**
  String get shareComposerNoteLabel;

  /// Hint for the editable note text used on the share card
  ///
  /// In ko, this message translates to:
  /// **'직접 입력하거나 기록을 편집해보세요'**
  String get shareComposerNoteHint;

  /// Preview guidance for the note line limit on the share card
  ///
  /// In ko, this message translates to:
  /// **'공유 이미지에는 앞의 5줄까지 보여요.'**
  String get shareComposerPreviewLimit;

  /// Button to generate the book share image
  ///
  /// In ko, this message translates to:
  /// **'공유 이미지 만들기'**
  String get shareComposerCreateButton;

  /// Page label for a note in the book share composition sheet
  ///
  /// In ko, this message translates to:
  /// **'{page}쪽'**
  String shareComposerPage(int page);

  /// Continue with Google button
  ///
  /// In ko, this message translates to:
  /// **'Google로 계속하기'**
  String get loginSocialGoogle;

  /// Continue with Apple button
  ///
  /// In ko, this message translates to:
  /// **'Apple로 계속하기'**
  String get loginSocialApple;

  /// Hint text for swipe to update page gesture
  ///
  /// In ko, this message translates to:
  /// **'◀ 밀어서 페이지 업데이트 ▶'**
  String get pageSwipeHint;

  /// Error message when webview fails to load a page
  ///
  /// In ko, this message translates to:
  /// **'페이지를 불러올 수 없습니다'**
  String get webviewLoadError;

  /// Start reading button in floating action bar
  ///
  /// In ko, this message translates to:
  /// **'독서 시작'**
  String get bottomBarStartReading;

  /// Record button in floating action bar
  ///
  /// In ko, this message translates to:
  /// **'기록'**
  String get bottomBarRecord;

  /// Start timer menu item in floating action bar
  ///
  /// In ko, this message translates to:
  /// **'타이머 시작'**
  String get bottomBarTimerStart;

  /// Update page menu item in floating action bar
  ///
  /// In ko, this message translates to:
  /// **'페이지 업데이트'**
  String get bottomBarPageUpdate;

  /// Add record menu item in floating action bar
  ///
  /// In ko, this message translates to:
  /// **'기록 추가'**
  String get bottomBarAddRecord;

  /// AI record search menu item in floating action bar
  ///
  /// In ko, this message translates to:
  /// **'AI 기록 검색'**
  String get bottomBarAiRecordSearch;

  /// Start now button for planned books
  ///
  /// In ko, this message translates to:
  /// **'바로 시작'**
  String get bookDetailStartNow;

  /// Subtitle for start now button
  ///
  /// In ko, this message translates to:
  /// **'독서를 지금 바로 시작합니다'**
  String get bookDetailStartNowSubtitle;

  /// Title for start reading dialog
  ///
  /// In ko, this message translates to:
  /// **'독서 시작'**
  String get bookDetailStartReadingTitle;

  /// Subtitle for start reading dialog
  ///
  /// In ko, this message translates to:
  /// **'목표 완독일을 설정하세요'**
  String get bookDetailStartReadingSubtitle;

  /// Title of the Google Cloud Vision data sharing consent sheet
  ///
  /// In ko, this message translates to:
  /// **'Google Cloud Vision OCR을 허용할까요?'**
  String get thirdPartyAiGoogleConsentTitle;

  /// Purpose of Google Cloud Vision data sharing
  ///
  /// In ko, this message translates to:
  /// **'문자를 추출하기 위해 선택한 페이지 이미지를 미국의 Google Cloud Vision으로 안전하게 전송합니다.'**
  String get thirdPartyAiGoogleConsentDescription;

  /// Data, recipient, and purpose for Google Cloud Vision sharing
  ///
  /// In ko, this message translates to:
  /// **'이전 항목: 선택·촬영·자른 책 페이지 이미지와 한국어/영어 언어 힌트\n이전 국가: 미국\n이전 시점·방법: OCR을 실행할 때마다 미국 리전 엔드포인트로 TLS 암호화 전송\n제공받는 자: Google LLC(1600 Amphitheatre Parkway, Mountain View, CA 94043, USA)\n연락처: Google Cloud 개인정보 보호 문의 양식(cloud.google.com/privacy)\n목적: 이미지 문자 추출\n보유·이용 기간: 이미지는 온라인 Vision 서비스의 메모리에서 처리되고 저장되지 않으며, 요청 메타데이터는 보안·운영을 위해 일시적으로 기록될 수 있음(공개된 정확한 기간 없음)'**
  String get thirdPartyAiGoogleDataDescription;

  /// Title of the OpenAI data sharing consent sheet
  ///
  /// In ko, this message translates to:
  /// **'OpenAI 기반 기능을 허용할까요?'**
  String get thirdPartyAiOpenAiConsentTitle;

  /// Purpose of OpenAI data sharing
  ///
  /// In ko, this message translates to:
  /// **'북골라스는 선택한 AI 기능에 미국의 OpenAI를 사용합니다. 동의한 뒤 아래에 안내된 데이터만 전송합니다.'**
  String get thirdPartyAiOpenAiConsentDescription;

  /// Data, recipient, and purpose for OpenAI sharing
  ///
  /// In ko, this message translates to:
  /// **'필요한 이전 항목: 책 제목·저자·장르, 독서 상태·날짜·페이지 진행률, 평점·리뷰, 독서 기록 유형·페이지 위치, 메모·하이라이트·OCR 텍스트, 독서 속도·목표 달성·시도·참여 통계, 입력한 질문\n주된 이전 국가·제공받는 자: 미국의 OpenAI OpCo, LLC(1455 3rd Street, San Francisco, CA 94158, USA)\n조건부 처리: 글로벌 네트워크 라우팅, 인프라, 보안 검토 또는 지원이 적용되면 OpenAI가 공개한 하위처리자가 해당 공개 국가에서 처리할 수 있음(openai.com/policies/sub-processor-list)\n이전 시점·방법: 사용자가 AI 기능을 실행할 때 TLS 암호화 전송. 추천 화면 진입 시 캐시가 없거나 만료되면 자동 추천을 생성하고, 동의 후 메모·하이라이트·OCR 기록 저장 시 임베딩을 자동 생성\n연락처: privacy@openai.com\n목적: 회상 검색·리뷰 초안·독서 인사이트·마인드맵·추천·키워드 추출·글쓰기 지원·의미 검색 임베딩 제공\n보유·이용 기간: API 입출력은 기본적으로 모델 학습에 사용되지 않음. 오남용 모니터링 로그는 최대 30일(보호·법적 필요 시 연장), 프롬프트 캐시 상태는 해당 기능 적용 시 최대 24시간 보관될 수 있음'**
  String get thirdPartyAiOpenAiDataDescription;

  /// Optional use and withdrawal notice for third-party AI sharing
  ///
  /// In ko, this message translates to:
  /// **'선택 사항입니다. 거부해도 기본 독서 관리 기능을 이용할 수 있습니다. 마이페이지에서 언제든 변경하거나 철회할 수 있습니다. 철회 성공이 확인된 뒤 시작하는 새 요청은 전송되지 않으며, 이미 시작된 요청은 완료될 수 있습니다.'**
  String get thirdPartyAiOptionalNotice;

  /// Google Vision overseas transfer refusal and withdrawal notice
  ///
  /// In ko, this message translates to:
  /// **'선택적인 국외 이전에 동의하지 않을 수 있습니다. 거부하면 Google OCR은 사용할 수 없지만 직접 텍스트를 입력하고 다른 독서 관리 기능은 이용할 수 있습니다. 마이페이지에서 언제든 동의하거나 철회할 수 있습니다. 철회 성공 확인 뒤 시작하는 새 OCR 요청은 전송되지 않습니다.'**
  String get thirdPartyAiGoogleOptionalNotice;

  /// OpenAI overseas transfer refusal and withdrawal notice
  ///
  /// In ko, this message translates to:
  /// **'선택적인 국외 이전에 동의하지 않을 수 있습니다. 거부하면 OpenAI 검색·요약·인사이트·추천·글쓰기 지원·의미 검색은 사용할 수 없지만 다른 독서 관리 기능은 이용할 수 있습니다. 마이페이지에서 언제든 동의하거나 철회할 수 있습니다. 철회 성공 확인 뒤 시작하는 새 요청은 전송되지 않으며, 이미 시작된 요청은 완료될 수 있습니다.'**
  String get thirdPartyAiOpenAiOptionalNotice;

  /// Decline optional overseas transfer button
  ///
  /// In ko, this message translates to:
  /// **'동의하지 않음'**
  String get thirdPartyAiDecline;

  /// Agree to Google OCR overseas transfer button
  ///
  /// In ko, this message translates to:
  /// **'Google OCR 국외 이전에 동의'**
  String get thirdPartyAiAgreeGoogle;

  /// Agree to OpenAI overseas transfer button
  ///
  /// In ko, this message translates to:
  /// **'OpenAI 국외 이전에 동의'**
  String get thirdPartyAiAgreeOpenAi;

  /// Assurance shown before optional overseas transfer
  ///
  /// In ko, this message translates to:
  /// **'동의하기 전에는 아무 데이터도 전송하지 않습니다.'**
  String get thirdPartyAiNothingSent;

  /// Consent summary current action label
  ///
  /// In ko, this message translates to:
  /// **'지금 하려는 일'**
  String get thirdPartyAiSectionAction;

  /// Consent summary current data label
  ///
  /// In ko, this message translates to:
  /// **'이번 기능에 필요한 데이터'**
  String get thirdPartyAiSectionData;

  /// Consent summary recipient label
  ///
  /// In ko, this message translates to:
  /// **'전송 대상'**
  String get thirdPartyAiSectionRecipient;

  /// Google OCR recipient summary
  ///
  /// In ko, this message translates to:
  /// **'Google Cloud Vision · 미국'**
  String get thirdPartyAiRecipientGoogle;

  /// OpenAI recipient summary
  ///
  /// In ko, this message translates to:
  /// **'OpenAI OpCo, LLC · 미국'**
  String get thirdPartyAiRecipientOpenAi;

  /// Provider-wide effect of Google OCR consent
  ///
  /// In ko, this message translates to:
  /// **'이 선택은 Google OCR을 사용할 때마다 적용됩니다.'**
  String get thirdPartyAiAdditionalGoogle;

  /// Provider-wide effect of OpenAI consent
  ///
  /// In ko, this message translates to:
  /// **'이 제공자 단위 선택은 OpenAI 회상 검색·리뷰 초안·독서 인사이트·마인드맵·추천·키워드 추출·글쓰기 지원·의미 검색 임베딩에 함께 적용됩니다.'**
  String get thirdPartyAiAdditionalOpenAi;

  /// Current action for Google OCR consent
  ///
  /// In ko, this message translates to:
  /// **'이 페이지 이미지에서 문자 추출'**
  String get thirdPartyAiContextGoogleOcr;

  /// Current data for Google OCR consent
  ///
  /// In ko, this message translates to:
  /// **'이 페이지 이미지와 한국어·영어 언어 힌트'**
  String get thirdPartyAiDataGoogleOcr;

  /// Current action for AI recall consent
  ///
  /// In ko, this message translates to:
  /// **'AI로 내 독서 기록 검색'**
  String get thirdPartyAiContextRecall;

  /// Current data for AI recall consent
  ///
  /// In ko, this message translates to:
  /// **'입력한 질문과 관련 책 정보·메모·하이라이트·OCR 텍스트'**
  String get thirdPartyAiDataRecall;

  /// Current action for AI review draft consent
  ///
  /// In ko, this message translates to:
  /// **'독서 기록을 바탕으로 리뷰 초안 작성'**
  String get thirdPartyAiContextReviewDraft;

  /// Current data for AI review draft consent
  ///
  /// In ko, this message translates to:
  /// **'책 제목·저자·장르·평점·기존 리뷰와 페이지 위치가 포함된 메모·하이라이트·OCR 텍스트 최대 15개'**
  String get thirdPartyAiDataReviewDraft;

  /// Current action for AI reading insights consent
  ///
  /// In ko, this message translates to:
  /// **'독서 활동에서 인사이트 생성'**
  String get thirdPartyAiContextReadingInsights;

  /// Current data for AI reading insights consent
  ///
  /// In ko, this message translates to:
  /// **'독서 날짜·진행률·속도·목표·시도·활동 통계'**
  String get thirdPartyAiDataReadingInsights;

  /// Current action for AI mind map consent
  ///
  /// In ko, this message translates to:
  /// **'이 책의 기록을 마인드맵으로 정리'**
  String get thirdPartyAiContextMindMap;

  /// Mind map state title when AI consent was declined
  ///
  /// In ko, this message translates to:
  /// **'마인드맵에 AI 이용 동의가 필요해요'**
  String get thirdPartyAiMindMapConsentRequiredTitle;

  /// Mind map state description when AI consent was declined
  ///
  /// In ko, this message translates to:
  /// **'독서 기록은 그대로 보관됩니다. 마인드맵으로 정리하고 싶을 때만 국외 이전 내용을 확인하고 동의해 주세요.'**
  String get thirdPartyAiMindMapConsentRequiredDescription;

  /// Action to reopen AI consent from the mind map
  ///
  /// In ko, this message translates to:
  /// **'동의 내용 다시 보기'**
  String get thirdPartyAiMindMapConsentRequiredAction;

  /// Current data for AI mind map consent
  ///
  /// In ko, this message translates to:
  /// **'독서 기록 유형·페이지 위치와 메모·하이라이트·OCR 텍스트; 저장된 기록 ID 대신 요청 전용 번호 사용'**
  String get thirdPartyAiDataMindMap;

  /// Current action for AI recommendations consent
  ///
  /// In ko, this message translates to:
  /// **'독서 활동을 바탕으로 책 추천'**
  String get thirdPartyAiContextRecommendations;

  /// Current data for AI recommendations consent
  ///
  /// In ko, this message translates to:
  /// **'책 정보·독서 상태와 진행률·평점·참여 통계'**
  String get thirdPartyAiDataRecommendations;

  /// Full provider-wide data summary in OpenAI consent settings
  ///
  /// In ko, this message translates to:
  /// **'기능에 따라 입력한 질문, 책 정보, 독서 상태·날짜·진행률, 평점·리뷰, 메모·하이라이트·OCR 텍스트, 독서 속도·목표·시도·활동 통계를 사용합니다.'**
  String get thirdPartyAiDataManageOpenAi;

  /// Settings context for Google OCR consent
  ///
  /// In ko, this message translates to:
  /// **'Google OCR 데이터 공유 관리'**
  String get thirdPartyAiContextManageGoogle;

  /// Settings context for OpenAI consent
  ///
  /// In ko, this message translates to:
  /// **'OpenAI 데이터 공유 관리'**
  String get thirdPartyAiContextManageOpenAi;

  /// Expand overseas transfer details
  ///
  /// In ko, this message translates to:
  /// **'국외 이전 상세보기'**
  String get thirdPartyAiShowDetails;

  /// Collapse overseas transfer details
  ///
  /// In ko, this message translates to:
  /// **'국외 이전 상세 접기'**
  String get thirdPartyAiHideDetails;

  /// Consent saving status
  ///
  /// In ko, this message translates to:
  /// **'선택을 저장하고 있어요…'**
  String get thirdPartyAiSaving;

  /// Consent status lookup progress
  ///
  /// In ko, this message translates to:
  /// **'공유 상태를 확인하고 있어요…'**
  String get thirdPartyAiCheckingStatus;

  /// Unknown consent grant result
  ///
  /// In ko, this message translates to:
  /// **'선택이 저장됐는지 확인하지 못했습니다. 이번 시도에서는 데이터를 전송하지 않습니다. 상태를 다시 확인하거나, 공유를 중지한 뒤 닫아 주세요.'**
  String get thirdPartyAiGrantStatusUnknown;

  /// Withdraw an uncertain grant before closing
  ///
  /// In ko, this message translates to:
  /// **'공유 중지 후 닫기'**
  String get thirdPartyAiStopSharingAndClose;

  /// Consent withdrawal progress
  ///
  /// In ko, this message translates to:
  /// **'공유를 중지하고 있어요…'**
  String get thirdPartyAiStoppingSharing;

  /// Consent persistence error
  ///
  /// In ko, this message translates to:
  /// **'선택을 저장하지 못했습니다. 연결 상태를 확인하고 다시 시도해 주세요.'**
  String get thirdPartyAiSaveFailed;

  /// Retry consent operation
  ///
  /// In ko, this message translates to:
  /// **'다시 시도'**
  String get thirdPartyAiRetry;

  /// Close consent details
  ///
  /// In ko, this message translates to:
  /// **'닫기'**
  String get thirdPartyAiClose;

  /// Consent status lookup error
  ///
  /// In ko, this message translates to:
  /// **'현재 공유 상태를 확인하지 못했습니다. 이번 시도에서는 데이터를 전송하지 않습니다. 계속하기 전에 상태를 다시 확인해 주세요.'**
  String get thirdPartyAiStatusUnavailable;

  /// Google Cloud privacy external link
  ///
  /// In ko, this message translates to:
  /// **'Google Cloud 개인정보 안내 열기'**
  String get thirdPartyAiGooglePrivacyLink;

  /// OpenAI subprocessors external link
  ///
  /// In ko, this message translates to:
  /// **'OpenAI 하위처리자 목록 열기'**
  String get thirdPartyAiOpenAiSubprocessorsLink;

  /// OpenAI privacy email link
  ///
  /// In ko, this message translates to:
  /// **'OpenAI 개인정보 문의 이메일'**
  String get thirdPartyAiOpenAiPrivacyContact;

  /// Title of AI data sharing settings section
  ///
  /// In ko, this message translates to:
  /// **'AI 데이터 공유'**
  String get thirdPartyAiSettingsTitle;

  /// Description of AI data sharing settings
  ///
  /// In ko, this message translates to:
  /// **'업체별 향후 전송 허용 여부를 관리합니다.'**
  String get thirdPartyAiSettingsDescription;

  /// Google Cloud Vision consent setting title
  ///
  /// In ko, this message translates to:
  /// **'Google Cloud Vision OCR'**
  String get thirdPartyAiGoogleSettingTitle;

  /// Google Cloud Vision consent setting subtitle
  ///
  /// In ko, this message translates to:
  /// **'텍스트 추출을 위한 선택한 페이지 이미지'**
  String get thirdPartyAiGoogleSettingSubtitle;

  /// OpenAI consent setting title
  ///
  /// In ko, this message translates to:
  /// **'OpenAI 기능'**
  String get thirdPartyAiOpenAiSettingTitle;

  /// OpenAI consent setting subtitle
  ///
  /// In ko, this message translates to:
  /// **'요청한 AI 결과에 필요한 독서 데이터'**
  String get thirdPartyAiOpenAiSettingSubtitle;

  /// Consent state allowed
  ///
  /// In ko, this message translates to:
  /// **'동의함'**
  String get thirdPartyAiStateAllowed;

  /// Consent state not allowed
  ///
  /// In ko, this message translates to:
  /// **'동의 안 함'**
  String get thirdPartyAiStateNotAllowed;

  /// Consent state unavailable
  ///
  /// In ko, this message translates to:
  /// **'상태 확인 불가'**
  String get thirdPartyAiStateUnavailable;

  /// Open provider consent details
  ///
  /// In ko, this message translates to:
  /// **'상세보기'**
  String get thirdPartyAiViewDetails;

  /// Retry consent status lookup
  ///
  /// In ko, this message translates to:
  /// **'상태 다시 확인'**
  String get thirdPartyAiRetryStatus;

  /// Confirmation after withdrawing third-party AI sharing consent
  ///
  /// In ko, this message translates to:
  /// **'이 업체로의 향후 전송을 중단했습니다.'**
  String get thirdPartyAiConsentWithdrawn;

  /// Error shown when third-party AI consent withdrawal is not persisted
  ///
  /// In ko, this message translates to:
  /// **'데이터 제공을 중단하지 못했습니다. 연결 상태를 확인하고 다시 시도해 주세요.'**
  String get thirdPartyAiConsentWithdrawFailed;

  /// History badge encouragement for a first reading attempt
  ///
  /// In ko, this message translates to:
  /// **'최고!'**
  String get historyTabAttemptEncouragementFirst;

  /// History badge encouragement for a second reading attempt
  ///
  /// In ko, this message translates to:
  /// **'잘하고 있다'**
  String get historyTabAttemptEncouragementSecond;

  /// History badge encouragement for a third reading attempt
  ///
  /// In ko, this message translates to:
  /// **'화이팅!'**
  String get historyTabAttemptEncouragementThird;

  /// History badge encouragement for later reading attempts
  ///
  /// In ko, this message translates to:
  /// **'계속 잘하고 있어!'**
  String get historyTabAttemptEncouragementMore;
}

class _AppLocalizationsDelegate
    extends LocalizationsDelegate<AppLocalizations> {
  const _AppLocalizationsDelegate();

  @override
  Future<AppLocalizations> load(Locale locale) {
    return SynchronousFuture<AppLocalizations>(lookupAppLocalizations(locale));
  }

  @override
  bool isSupported(Locale locale) =>
      <String>['en', 'ko'].contains(locale.languageCode);

  @override
  bool shouldReload(_AppLocalizationsDelegate old) => false;
}

AppLocalizations lookupAppLocalizations(Locale locale) {
  // Lookup logic when only language code is specified.
  switch (locale.languageCode) {
    case 'en':
      return AppLocalizationsEn();
    case 'ko':
      return AppLocalizationsKo();
  }

  throw FlutterError(
    'AppLocalizations.delegate failed to load unsupported locale "$locale". This is likely '
    'an issue with the localizations generation tool. Please file an issue '
    'on GitHub with a reproducible sample app and the gen-l10n configuration '
    'that was used.',
  );
}
