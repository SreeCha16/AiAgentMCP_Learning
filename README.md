# 🧪 Playwright Login Test Framework

A comprehensive Playwright test automation framework for login functionality testing with detailed HTML reporting and automatic storage management.

---

## ✨ Features

✅ **3 Complete Test Cases**
- TC-01: Positive login test (valid credentials)
- TC-02: Negative test (invalid username)
- TC-03: Negative test (invalid password)

✅ **Enhanced Test Execution**
- 🔍 Automatic browser window maximization
- ⏱️ Slow motion mode (500ms delays) for observation
- 📸 Meaningful screenshots at each step
- 🧹 Automatic cleanup of old results (storage management)

✅ **Detailed Reporting**
- 📊 Extent-style HTML report with metrics
- 🖼️ Embedded screenshot thumbnails for each step
- ✓ Per-step validation details
- 📈 Pass/fail statistics

✅ **Meaningful Screenshot Naming**
Each screenshot is named after its action for clarity:
- `login_page` - Initial page load
- `username_entered` - After entering username
- `password_entered` - After entering password
- `submit_clicked` - After clicking submit
- `success_page_url_verified` - URL verification
- `success_message_verified` - Message validation
- `logout_link_verified` - Logout element check
- `error_message_displayed` - Error visibility
- `error_message_verified` - Error text validation

---

## 🚀 Quick Start

### Option 1: One-Command Full Execution (Recommended)
```bash
npm run run:all
```
This command:
1. 🧹 Cleans up old screenshots and reports
2. 🧪 Runs tests in slow motion (headed mode) so you can watch
3. 📊 Generates an Extent-style HTML report
4. 📸 Embeds all step-by-step screenshots in the report

### Option 2: Run Tests Only (Slow Motion)
```bash
npm run test:slow
```
or
```bash
npx playwright test --headed --slomo=500
```

### Option 3: Run Tests Normal Speed
```bash
npm test
```

### Option 4: Run Tests with UI Mode (Interactive)
```bash
npm run test:ui
```

---

## 📚 Available Commands

| Command | Purpose |
|---------|---------|
| `npm run run:all` | Full workflow: cleanup → test → report |
| `npm run test:slow` | Run tests in slow motion (headed) |
| `npm test` | Run tests normal speed |
| `npm run test:headed` | Run tests in headed mode |
| `npm run test:debug` | Debug mode with inspector |
| `npm run test:ui` | Interactive UI mode |
| `npm run cleanup` | Clear screenshots and reports |
| `npm run report:generate` | Generate HTML report only |
| `npm run test:report` | View Playwright's native HTML report |

---

## 📁 Project Structure

```
/Users/SreeCha/VisualStudio/AIAgentMCP_Learning/
├── tests/
│   └── login.spec.ts              # Test cases with meaningful steps
├── test-results/
│   ├── screenshots/               # Step-by-step PNG screenshots
│   ├── extent-report.html         # Final HTML report with screenshots
│   └── results.json               # Playwright JSON results
├── cleanup.js                     # Cleanup utility script
├── generate-report.js             # Report generation script
├── run-all-tests.js              # Complete execution workflow
├── playwright.config.ts           # Playwright configuration
├── package.json                   # Dependencies & scripts
├── .vscode/tasks.json            # VS Code tasks
└── README.md                      # This file
```

---

## 🎯 Test Case Details

### TC-01: Positive Login Test - Valid Credentials
**Test Data:**
- Username: `student`
- Password: `Password123`

**Validations:**
1. ✓ Login page loads successfully
2. ✓ Username field accepts input
3. ✓ Password field accepts input
4. ✓ Submit button responds to click
5. ✓ URL redirects to `logged-in-successfully`
6. ✓ Success message displays "Congratulations"
7. ✓ Logout link is visible

### TC-02: Negative Login Test - Invalid Username
**Test Data:**
- Username: `incorrectUser`
- Password: `Password123`

**Validations:**
1. ✓ Login page loads
2. ✓ Invalid username is entered
3. ✓ Valid password is entered
4. ✓ Submit is clicked
5. ✓ Error message appears
6. ✓ Error text is exactly: "Your username is invalid!"

### TC-03: Negative Login Test - Invalid Password
**Test Data:**
- Username: `student`
- Password: `incorrectPassword`

**Validations:**
1. ✓ Login page loads
2. ✓ Valid username is entered
3. ✓ Invalid password is entered
4. ✓ Submit is clicked
5. ✓ Error message appears
6. ✓ Error text is exactly: "Your password is invalid!"

---

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

---

## 📊 Understanding the Report

The generated `extent-report.html` includes:

- **Summary Section**
  - Total tests run
  - Tests passed/failed
  - Pass rate percentage

- **Detailed Results Table**
  - Test case name
  - Pass/Fail status (with color coding)
  - Execution duration
  - Execution timestamp
  - Error messages (if any)
  - **Clickable screenshot thumbnails** for each step

- **Screenshots**
  - Click any thumbnail to view full-size image
  - Screenshots are named meaningfully for clarity
  - Shows browser state at each validation step

---

## 🧹 Storage Management

The framework automatically manages storage by:

1. **Pre-test Cleanup** - Old screenshots and reports are removed before each run
2. **Named Artifacts** - Only current test run results are kept
3. **Optional Manual Cleanup** - Run `npm run cleanup` anytime

This keeps your laptop storage optimized! 💾

---

## 🎬 Slow Motion Execution

All default test runs use slow motion (500ms delays) when run via `npm run run:all` or `npm run test:slow`.

This allows you to:
- 👀 See exactly what the test is doing
- 🔍 Identify issues visually
- 📸 Understand each validation step
- ✅ Verify test logic is correct

---

## ⚡ Performance Notes

- **Test Duration**: ~30-40 seconds per test case (includes 500ms slow motion delays)
- **Total Suite Duration**: ~2-3 minutes (3 tests + cleanup + report generation)
- **Screenshot Count**: 7 per test × 3 tests = 21 screenshots total
- **Storage Impact**: ~50-100 MB per run (cleaned automatically)

---

## 🐛 Troubleshooting

**Issue: Tests fail with "Executable doesn't exist"**
```bash
npx playwright install chromium
```

**Issue: Browser doesn't maximize**
- This is expected behavior on macOS; the test still executes fully
- The maximization command is a best-effort approach

**Issue: Screenshots not appearing in report**
1. Ensure tests ran successfully: `npm run test:slow`
2. Check `test-results/screenshots/` directory
3. Regenerate report: `npm run report:generate`

---

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Review the HTML report for detailed error messages
3. Run tests in debug mode: `npm run test:debug`
4. Check test results in `test-results/` directory

---

## 📝 License

ISC - See package.json for details

---

**Last Updated**: 11 December 2025
**Framework Version**: 1.0.0
**Playwright Version**: ^1.48.2
