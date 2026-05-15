# Mobile App E2E Automation Framework

A production-ready Mobile End-to-End Test Automation Framework built with **WebdriverIO v8** and **Appium 2.x**, targeting the Sauce Labs "My Demo App" React Native e-commerce application on Android and iOS.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [App Under Test](#app-under-test)
3. [Prerequisites](#prerequisites)
4. [Installation](#installation)
5. [Downloading the App](#downloading-the-app)
6. [Running Tests Locally](#running-tests-locally)
7. [Running on Android Emulator](#running-on-android-emulator)
8. [Running on iOS Simulator](#running-on-ios-simulator)
9. [Running on a Real Device](#running-on-a-real-device)
10. [Framework Structure](#framework-structure)
11. [Page Object Model](#page-object-model)
12. [Adding New Tests](#adding-new-tests)
13. [Test Data Management](#test-data-management)
14. [CI/CD Pipeline](#cicd-pipeline)
15. [Test Reporting with Allure](#test-reporting-with-allure)
16. [Configuration Reference](#configuration-reference)
17. [Troubleshooting](#troubleshooting)

---

## Project Overview

This framework provides a scalable, maintainable approach to mobile E2E testing using industry-standard tooling:

- **WebdriverIO v8** - test runner and browser/app automation API
- **Appium 2.x** - mobile automation server with pluggable driver architecture
- **UiAutomator2** - Android automation driver
- **XCUITest** - iOS automation driver
- **Mocha** - test framework (BDD-style `describe`/`it` blocks)
- **Allure** - rich HTML test reports with screenshots and step logs
- **ESLint + Prettier** - code quality and formatting enforcement
- **GitHub Actions** - CI/CD pipeline with matrix test execution

### Key Design Principles

- **Page Object Model (POM)** - UI interactions are encapsulated in page classes, keeping tests clean and readable
- **Environment-driven configuration** - all device names, credentials, and settings are loaded from `.env`
- **Cross-platform** - same test specs run on both Android and iOS via platform-specific capability files
- **Automatic screenshot on failure** - every failed test captures a screenshot for debugging
- **Structured logging** - color-coded console output and persistent log files per test run
- **Retry on flakiness** - configurable retry count for inherently flaky mobile interactions

---

## App Under Test

**Sauce Labs My Demo App (React Native)**
- Repository: https://github.com/saucelabs/my-demo-app-rn
- Releases: https://github.com/saucelabs/my-demo-app-rn/releases

This app was selected because:
- It is open-source and freely available with no licensing restrictions
- It covers all typical e-commerce flows: login, product catalog, cart, and checkout
- It uses accessibility IDs (`testID` props) on all interactive elements, enabling reliable, stable selectors that work identically on Android and iOS
- It provides locked/problem user accounts specifically designed to test negative paths
- It includes a "Reset App State" menu option, making test isolation straightforward

**Tested Flows:**

| Feature | Scenarios Covered |
|---------|------------------|
| Login | Valid login, invalid credentials, locked user, empty fields, logout |
| Catalog | Product listing, sorting (4 options), product detail navigation, add to cart |
| Cart | Empty cart, add items, remove items, continue shopping, checkout navigation |
| Checkout | Shipping info validation, order review, full end-to-end purchase flow |
| Navigation | Side menu, product detail back-navigation, gesture scrolling, cart navigation |

---

## Prerequisites

Ensure the following are installed before proceeding.

### All Platforms

| Tool | Minimum Version | Install |
|------|----------------|---------|
| Node.js | 18.0.0 | https://nodejs.org |
| npm | 9.0.0 | Bundled with Node.js |
| Java JDK | 17 | https://adoptium.net |
| Git | Any | https://git-scm.com |

Verify installations:

```bash
node --version
npm --version
java -version
```

### Android Testing

| Tool | Notes |
|------|-------|
| Android Studio | https://developer.android.com/studio |
| Android SDK | API level 30 (Android 11) |
| Android Build Tools | 34.0.0 |
| ANDROID_HOME | Must be set as environment variable |

Set `ANDROID_HOME` in your shell profile:

```bash
# macOS/Linux
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator
```

```powershell
# Windows PowerShell
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:PATH += ";$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\emulator"
```

### iOS Testing (macOS only)

| Tool | Notes |
|------|-------|
| Xcode | 14.0+ from Mac App Store |
| Xcode Command Line Tools | `xcode-select --install` |
| iOS Simulator | Included with Xcode |
| Carthage | `brew install carthage` |

---

## Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd MobileAppAutomationWithWdio
```

### 2. Install Node Dependencies

```bash
npm install
```

### 3. Install Appium Drivers

```bash
npm run setup:appium
```

This runs `appium driver install uiautomator2 && appium driver install xcuitest`.

Verify:

```bash
npx appium driver list --installed
```

### 4. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` to match your device setup. The defaults target a Pixel 4 emulator on Android 11:

```env
APPIUM_HOST=localhost
APPIUM_PORT=4723
ANDROID_DEVICE_NAME=Pixel_4_API_30
ANDROID_PLATFORM_VERSION=11.0
ANDROID_APP_PATH=./app/Android.MyDemoAppRN.apk
IOS_DEVICE_NAME=iPhone 14
IOS_PLATFORM_VERSION=16.0
IOS_APP_PATH=./app/MyDemoAppRN.app
LOG_LEVEL=info
TEST_RETRIES=1
MAX_INSTANCES=1
STANDARD_USER_EMAIL=bob@example.com
STANDARD_USER_PASSWORD=10203040
LOCKED_USER_EMAIL=alice@example.com
LOCKED_USER_PASSWORD=10203040
```

---

## Downloading the App

### Android APK

```bash
npm run download:app
# or:
node scripts/downloadApp.js android
```

Saved to `./app/Android.MyDemoAppRN.apk`.

### iOS App

```bash
node scripts/downloadApp.js ios
cd app && unzip iOS.MyDemoAppRN.app.zip
```

### Manual Download

If the script is blocked by a proxy:

1. Visit https://github.com/saucelabs/my-demo-app-rn/releases
2. Download `Android.MyDemoAppRN.apk` and/or `iOS.MyDemoAppRN.app.zip`
3. Place in `./app/`

---

## Running Tests Locally

### Android

```bash
# All suites
npm run test:android

# Individual suites
npm run test:android:login
npm run test:android:catalog
npm run test:android:cart
npm run test:android:checkout
npm run test:android:navigation
```

### iOS (macOS only)

```bash
npm run test:ios
npm run test:ios:login
npm run test:ios:catalog
```

### Single Spec File

```bash
npx wdio run wdio.android.conf.js --spec tests/specs/login.spec.js
```

### Filter by Test Name

```bash
npx wdio run wdio.android.conf.js --mochaOpts.grep "should login with valid"
```

### Code Quality

```bash
npm run lint           # ESLint check
npm run lint:fix       # ESLint auto-fix
npm run format:check   # Prettier check
npm run format         # Prettier apply
```

---

## Running on Android Emulator

### Step 1 — Install Android Studio

Download and install from [developer.android.com/studio](https://developer.android.com/studio). The installer includes the Android SDK, platform tools, and emulator automatically. Accept all defaults.

### Step 2 — Add Android SDK to your PATH

**Windows (PowerShell) — run once:**

```powershell
[System.Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\Sdk", "User")
[System.Environment]::SetEnvironmentVariable(
  "Path",
  [System.Environment]::GetEnvironmentVariable("Path","User") + ";$env:LOCALAPPDATA\Android\Sdk\platform-tools;$env:LOCALAPPDATA\Android\Sdk\emulator",
  "User"
)
```

Close and reopen your terminal, then verify:

```powershell
adb --version
# Android Debug Bridge version 1.x.x
```

**macOS/Linux — add to `~/.zshrc` or `~/.bashrc`:**

```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator
```

Then reload: `source ~/.zshrc`

### Step 3 — Install the system image

```bash
sdkmanager "system-images;android-30;google_apis;x86_64"
sdkmanager --licenses
```

Or via Android Studio: **Tools > SDK Manager > SDK Platforms** → check **Android 11 (API 30)** → Apply.

### Step 4 — Create the AVD (Android Virtual Device)

**Command line:**

```bash
avdmanager create avd \
  --name "Pixel_4_API_30" \
  --package "system-images;android-30;google_apis;x86_64" \
  --device "pixel_4"
```

**Android Studio GUI:**

1. **Tools > Device Manager > Create Device**
2. Hardware profile: **Pixel 4**
3. System image: **Android 11 (API 30, Google APIs, x86_64)**
4. Name: `Pixel_4_API_30` → Finish

### Step 5 — Start the emulator

**Windows:**

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\emulator\emulator.exe" -avd Pixel_4_API_30
```

**macOS/Linux:**

```bash
$ANDROID_HOME/emulator/emulator -avd Pixel_4_API_30
```

Wait until the emulator fully boots (Android home screen appears), then confirm it is detected:

```bash
adb devices
# List of devices attached
# emulator-5554   device
```

### Step 6 — Run the tests

```bash
npm run test:android        # full suite
npm run test:android:login  # single suite
```

The framework auto-installs the APK on the emulator and starts Appium in the background — no manual steps needed after boot.

---

## Running on iOS Simulator

> **macOS only.** Xcode and iOS simulators are not available on Windows or Linux.

### Step 1 — Install Xcode

Install from the Mac App Store (search "Xcode"). After installation, accept the licence and install command-line tools:

```bash
sudo xcode-select --install
sudo xcodebuild -license accept
```

### Step 2 — Verify available simulators

```bash
xcrun simctl list devices available
```

Look for an **iPhone 14** entry under iOS 16.x. If missing, open Xcode → **Settings > Platforms** and download the iOS 16 simulator runtime.

### Step 3 — Boot the simulator

```bash
xcrun simctl boot "iPhone 14"
open -a Simulator   # opens the Simulator UI window
```

Confirm it is running:

```bash
xcrun simctl list devices | grep Booted
```

### Step 4 — Update `.env`

```env
IOS_DEVICE_NAME=iPhone 14
IOS_PLATFORM_VERSION=16.0
IOS_APP_PATH=./app/MyDemoAppRN.app
```

### Step 5 — Download the iOS app

```bash
node scripts/downloadApp.js ios
cd app && unzip iOS.MyDemoAppRN.app.zip
```

### Step 6 — Run the tests

```bash
npm run test:ios        # full suite
npm run test:ios:login  # single suite
```

---

## Running on a Real Device

### Android Real Device

#### Prerequisites

- USB cable or Wi-Fi ADB connection
- **USB debugging enabled** on the device:
  1. Go to **Settings > About phone**
  2. Tap **Build number** 7 times to unlock Developer Options
  3. Go to **Settings > Developer options** → enable **USB debugging**

#### Step 1 — Connect the device

Plug in via USB, then:

```bash
adb devices
# List of devices attached
# R3CN90XXXXX   device   ← your phone's serial number
```

If it shows `unauthorized`, accept the "Allow USB debugging?" prompt on the phone.

#### Step 2 — Get the device name and Android version

```bash
adb shell getprop ro.product.model       # e.g. Pixel 6
adb shell getprop ro.build.version.release  # e.g. 13
```

#### Step 3 — Update `.env`

```env
ANDROID_DEVICE_NAME=Pixel 6          # exact value from ro.product.model
ANDROID_PLATFORM_VERSION=13          # exact value from ro.build.version.release
ANDROID_APP_PATH=./app/Android.MyDemoAppRN.apk
```

#### Step 4 — Run the tests

```bash
npm run test:android
```

Appium installs the APK on the real device automatically on first run.

#### Wi-Fi ADB (optional, cable-free)

```bash
# With USB cable first, enable Wi-Fi pairing (Android 11+)
adb tcpip 5555
adb connect <device-ip>:5555
# Now unplug USB
adb devices   # device should still appear
```

---

### iOS Real Device

> Requires a **paid Apple Developer account** ($99/year) to sign and deploy the app.

#### Prerequisites

- Apple Developer account with a provisioning profile
- Xcode installed
- Device registered in your Apple Developer portal

#### Step 1 — Install ios-deploy

```bash
brew install ios-deploy
```

#### Step 2 — Get the device UDID

Connect the device via USB, then:

```bash
xcrun xctrace list devices
# iPhone 14 Pro (17.x) (XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX)
```

Or open Xcode → **Window > Devices and Simulators** and copy the Identifier field.

#### Step 3 — Sign the app (if needed)

Open the project in Xcode, select your **Team** under **Signing & Capabilities**, and build to the device at least once to install the signed IPA.

#### Step 4 — Update `.env`

```env
IOS_DEVICE_NAME=iPhone 14 Pro        # or use the UDID for exactness
IOS_PLATFORM_VERSION=17.0
IOS_APP_PATH=./app/MyDemoAppRN.ipa   # path to your signed IPA
```

For targeting by UDID (avoids name-matching issues):

```env
IOS_DEVICE_NAME=XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
```

#### Step 5 — Run the tests

```bash
npm run test:ios
```

---

## Framework Structure

```
MobileAppAutomationWithWdio/
+--.github/workflows/mobile-tests.yml    GitHub Actions CI/CD pipeline
+--app/.gitkeep                          APK/IPA go here (binaries gitignored)
+--config/
|  +--capabilities/
|  |  +--android.caps.js                 Android Appium capabilities
|  |  +--ios.caps.js                     iOS Appium capabilities
|  +--constants.js                       Timeouts, sort options, platform constants
+--pages/
|  +--BasePage.js                        Base class: shared wait/tap/type/scroll methods
|  +--LoginPage.js                       Login screen interactions
|  +--CatalogPage.js                     Product catalog screen
|  +--ProductDetailPage.js               Product detail screen
|  +--CartPage.js                        Shopping cart screen
|  +--CheckoutAddressPage.js             Shipping info form
|  +--CheckoutReviewPage.js              Order review screen
|  +--CheckoutCompletePage.js            Order confirmation screen
|  +--MenuPage.js                        Side navigation drawer
+--tests/
|  +--data/
|  |  +--users.js                        Test user credentials
|  |  +--products.js                     Product data and checkout fixtures
|  +--specs/
|     +--login.spec.js
|     +--catalog.spec.js
|     +--cart.spec.js
|     +--checkout.spec.js
|     +--navigation.spec.js
+--utils/
|  +--logger.js                          Color-coded logger with file persistence
|  +--gestures.js                        Swipe, scroll, long press, pinch
|  +--helpers.js                         waitForElement, tap, typeText, getText
+--scripts/downloadApp.js                APK/IPA download utility
+--.env.example                          Environment config template
+--wdio.shared.conf.js                   Shared WDIO config: reporters, hooks, timeouts
+--wdio.android.conf.js                  Android entry point
+--wdio.ios.conf.js                      iOS entry point
+--package.json
```

### Folder Responsibilities

| Folder | Purpose |
|--------|---------|
| `config/` | Device capabilities and shared constants. No test logic. |
| `pages/` | One class per screen. Owns all selectors and user-action methods. |
| `tests/specs/` | Feature tests. Use page objects and data files only - no raw selectors. |
| `tests/data/` | User accounts, product info, checkout data. Env-var backed. |
| `utils/` | Logging, element helpers, and gesture implementations. |
| `scripts/` | Standalone maintenance utilities. |

---

## Page Object Model

### Design Pattern

Each app screen has a dedicated Page Object class that:

1. Defines all selectors as private constants (`const SELECTORS = { ... }`)
2. Extends `BasePage` for shared interaction capabilities
3. Exposes action methods named for user intent (`login()`, `addToCart()`, `tapCheckout()`)
4. Exports a singleton instance (`module.exports = new LoginPage()`)

### Selector Strategy

All selectors use Appium's accessibility ID strategy (`~` prefix), mapping to React Native `testID` props. These resolve to `content-desc` on Android and `accessibilityIdentifier` on iOS. Every selector works cross-platform with zero changes.

```javascript
const SELECTORS = {
  LOGIN_BUTTON:  '~test-LOGIN',      // Works on Android and iOS
  USERNAME_FIELD: '~test-Username',
};
```

### Test Code - Clean, Selector-Free

```javascript
// tests/specs/login.spec.js
it('should login with valid credentials', async () => {
  await loginPage.login(users.STANDARD_USER.email, users.STANDARD_USER.password);
  await catalogPage.waitForPageLoad();
  expect(await catalogPage.getProductCount()).toBeGreaterThan(0);
});
```

---

## Adding New Tests

### Step 1: Create a Page Object for the New Screen

```javascript
// pages/MyNewPage.js
'use strict';
const { BasePage } = require('./BasePage');
const { TIMEOUTS } = require('../config/constants');

const SELECTORS = {
  PAGE_HEADER: '~test-MyNewPage',
  ACTION_BUTTON: '~test-Action Button',
};

class MyNewPage extends BasePage {
  constructor() { super('MyNewPage'); }

  async waitForPageLoad() {
    await this.waitForPageToLoad(SELECTORS.PAGE_HEADER, TIMEOUTS.LONG);
  }

  async tapActionButton() {
    this.log.step('Tapping action button');
    await this.tap(SELECTORS.ACTION_BUTTON);
  }
}

module.exports = new MyNewPage();
```

### Step 2: Write the Spec File

```javascript
// tests/specs/myfeature.spec.js
'use strict';
const loginPage = require('../../pages/LoginPage');
const myNewPage = require('../../pages/MyNewPage');
const users = require('../data/users');

describe('My New Feature', () => {
  before(async () => {
    await loginPage.waitForPageLoad();
    await loginPage.login(users.STANDARD_USER.email, users.STANDARD_USER.password);
  });

  afterEach(async () => {
    // reset app state here
  });

  it('should perform expected action', async () => {
    await myNewPage.waitForPageLoad();
    await myNewPage.tapActionButton();
    expect(await myNewPage.isDisplayed('~test-Result')).toBe(true);
  });
});
```

### Step 3: Add npm Script (optional)

```json
"test:android:myfeature": "wdio run wdio.android.conf.js --spec tests/specs/myfeature.spec.js"
```

### Best Practices

- One `describe` block per feature or user story
- Use `before` for one-time setup (login); `beforeEach` for per-test setup
- Reset app state in `afterEach` using the "Reset App State" menu option
- Log out in `after` to leave a clean state for the next suite
- Wrap all cleanup in `try/catch` so cleanup errors do not mask test failures
- No raw selectors in spec files - always call a page object method
- Use `this.log.step('...')` for clear Allure report output

---

## Test Data Management

### Users (`tests/data/users.js`)

| Constant | Email | Use Case |
|----------|-------|----------|
| `STANDARD_USER` | bob@example.com | All happy-path tests |
| `LOCKED_OUT_USER` | alice@example.com | Negative login scenarios |
| `PROBLEM_USER` | problem_user@example.com | Edge case tests |
| `INVALID_USER` | invalid@example.com | Wrong credential tests |

Credentials load from `.env` variables first, falling back to hardcoded defaults. CI injects real secrets without modifying source code.

### Products (`tests/data/products.js`)

- All 6 catalog products with names, prices, and descriptions
- `VALID_CHECKOUT_INFO` - valid shipping address for checkout tests
- `INVALID_CHECKOUT_INFO.MISSING_FIRSTNAME` / `MISSING_LASTNAME` / `MISSING_POSTAL` - negative validation scenarios

---

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/mobile-tests.yml`) triggers on push to `main`/`develop`/feature branches and on pull requests.

### Stages

```
push / pull_request
|
+-- lint (ubuntu-latest)
|     ESLint + Prettier format check
|
+-- android-tests (macos-latest) [5 parallel jobs via matrix]
      login | catalog | cart | checkout | navigation
      Each job:
        Setup Node 20, Java 17, Android SDK
        Create + boot Pixel 4 emulator (API 30)
        Download APK from GitHub releases
        Install Appium + UiAutomator2 driver
        Run assigned test suite
        Generate Allure report
        Upload artifacts (report, logs, screenshots)
```

### Matrix Strategy

`fail-fast: false` ensures all 5 suites complete independently. Each job uploads its own artifact set named `android-test-results-{suite}`.

### Manual Trigger

**Actions > Mobile E2E Tests > Run workflow** - optionally supply `test_suite` input to run a single suite.

### Artifacts (retained 30 days)

- `allure-results/`
- `allure-report/`
- `logs/`
- `screenshots/`

---

## Test Reporting with Allure

```bash
npm run allure:generate   # Build HTML report from allure-results/
npm run allure:open       # Open report in default browser
npm run report            # Both commands in sequence
```

**Report contents:**

- Suite-level pass/fail/broken/skipped summary
- Per-test step logs from `this.log.step()` calls in page objects
- Failure screenshots auto-attached by the `afterTest` hook in shared config
- Test history and trend graphs across multiple runs
- Environment metadata (device name, platform version)

**System-wide Allure CLI:**

```bash
brew install allure          # macOS
scoop install allure         # Windows (Scoop)
choco install allure         # Windows (Chocolatey)
```

---

## Configuration Reference

### Timeouts (`config/constants.js`)

| Constant | Value | When to Use |
|----------|-------|-------------|
| `SHORT` | 5000ms | Quick boolean existence checks |
| `MEDIUM` | 15000ms | Error messages, modals, transitions |
| `LONG` | 30000ms | Standard element waits (default) |
| `EXTRA_LONG` | 60000ms | App launch, first screen load |
| `ANIMATION` | 1000ms | Post-interaction animation pause |

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `APPIUM_HOST` | localhost | Appium server hostname |
| `APPIUM_PORT` | 4723 | Appium server port |
| `ANDROID_DEVICE_NAME` | Pixel_4_API_30 | AVD name or device serial |
| `ANDROID_PLATFORM_VERSION` | 11.0 | Android OS version |
| `ANDROID_APP_PATH` | ./app/Android.MyDemoAppRN.apk | Path to APK |
| `IOS_DEVICE_NAME` | iPhone 14 | Simulator name or UDID |
| `IOS_PLATFORM_VERSION` | 16.0 | iOS version |
| `IOS_APP_PATH` | ./app/MyDemoAppRN.app | Path to .app bundle |
| `LOG_LEVEL` | info | error / warn / info / debug |
| `TEST_RETRIES` | 1 | Mocha retries per failed test |
| `MAX_INSTANCES` | 1 | Parallel Appium sessions |
| `STANDARD_USER_EMAIL` | bob@example.com | Happy path user email |
| `STANDARD_USER_PASSWORD` | 10203040 | Happy path user password |

---

## Troubleshooting

### Appium fails to connect

```bash
# Check port 4723 usage
netstat -an | grep 4723          # macOS/Linux
netstat -an | findstr 4723       # Windows

# Start Appium with debug output
npx appium --port 4723 --log-level debug
```

### APK not found

```bash
npm run download:app
ls app/
```

### Emulator not detected

```bash
adb kill-server && adb start-server
adb devices
```

### UiAutomator2 driver missing

```bash
npx appium driver list
npx appium driver install uiautomator2
```

### Element not found

1. Inspect with **Appium Inspector** to confirm the correct `accessibilityId`
2. Increase timeout: use `TIMEOUTS.EXTRA_LONG` for slow screens
3. Call `await browser.hideKeyboard()` before tapping fields
4. Add `waitForPageLoad()` before interacting with a new screen

### Slow execution

1. Enable hardware acceleration in AVD Advanced Settings (HAXM/WHPX)
2. `'appium:disableWindowAnimation': true` is already set for Android
3. Increase AVD JVM heap in Android Studio Device Manager

### iOS - WebDriverAgent build failure

```bash
xcrun simctl shutdown all
xcrun simctl erase all
open -a Simulator
```

### Run Appium Doctor

```bash
npx appium doctor --android   # Android environment check
npx appium doctor --ios       # iOS environment check (macOS only)
```

Fix all issues flagged as MISSING before running tests.

---

## License

MIT - see `package.json` for details.
