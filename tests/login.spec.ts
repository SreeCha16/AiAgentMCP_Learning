import { test, expect, Page, TestInfo } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

const LOGIN_URL = '/practice-test-login/';

// Ensure screenshots directory exists
const screenshotsDir = path.join(process.cwd(), 'test-results', 'screenshots');
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
  console.log('✅ Created screenshots directory:', screenshotsDir);
}

async function capture(page: Page, testInfo: TestInfo, stepName: string) {
  try {
    const safeTitle = testInfo.title.replace(/[^a-z0-9_\-]/gi, '_');
    const filename = `${safeTitle}_${stepName}.png`;
    const filePath = path.join(screenshotsDir, filename);
    
    // Take screenshot
    await page.screenshot({ path: filePath, fullPage: true });
    console.log(`✅ Screenshot saved: ${filename}`);
    return filePath;
  } catch (error) {
    console.error(`❌ Failed to capture screenshot for step ${stepName}:`, error);
    throw error;
  }
}

async function navigateToLoginPage(page: Page) {
  await page.goto(LOGIN_URL);
  await page.waitForLoadState('networkidle');
}

test.describe('Login Test Cases - Practice Test Automation', () => {
  
  test('TC-01: Positive Login Test - Valid Credentials', async ({ page }, testInfo) => {
    console.log('\n🚀 Starting Test: TC-01 - Positive Login');
    console.log(`📁 Screenshots will be saved to: ${screenshotsDir}`);
    
    // Maximize browser window (best effort - may not work on all OS)
    try {
      await page.evaluate(() => {
        if (window.screen) {
          window.resizeTo(window.screen.width, window.screen.height);
        }
      });
      console.log('✅ Browser window maximized');
    } catch (error) {
      console.log('⚠️ Browser maximize not available (OS limitation), continuing with test...');
    }
    
    // Step 1: Navigate to login page
    await navigateToLoginPage(page);
    await page.waitForTimeout(1200);
    await capture(page, testInfo, '01_login_page');
    
    // Step 2: Enter username (student)
    const usernameField = page.locator('input[id="username"]');
    await page.waitForTimeout(800);
    await usernameField.fill('student');
    await page.waitForTimeout(800);
    await capture(page, testInfo, '02_username_entered');
    
    // Step 3: Enter password (Password123)
    const passwordField = page.locator('input[id="password"]');
    await page.waitForTimeout(800);
    await passwordField.fill('Password123');
    await page.waitForTimeout(800);
    await capture(page, testInfo, '03_password_entered');
    
    // Step 4: Click submit button
    const submitButton = page.locator('button#submit');
    await page.waitForTimeout(800);
    await submitButton.click();
    await page.waitForTimeout(1200);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    await capture(page, testInfo, '04_submit_clicked');
    
    // Step 5: Verify URL contains success path
    await expect(page).toHaveURL(/.*logged-in-successfully/);
    await page.waitForTimeout(800);
    await capture(page, testInfo, '05_success_page_url_verified');
    
    // Step 6: Verify success message
    const successMessage = page.locator('body');
    const messageText = await successMessage.textContent();
    const hasSuccessText = messageText?.includes('Congratulations') || messageText?.includes('successfully logged in');
    expect(hasSuccessText).toBeTruthy();
    await page.waitForTimeout(600);
    await capture(page, testInfo, '06_success_message_verified');
    
    // Step 7: Verify logout link is displayed
    const logoutLink = page.locator('a:has-text("Log out")');
    await expect(logoutLink).toBeVisible();
    await page.waitForTimeout(600);
    await capture(page, testInfo, '07_logout_link_verified');
  });

  test('TC-02: Negative Login Test - Invalid Username', async ({ page }, testInfo) => {
    // Maximize browser window (best effort - may not work on all OS)
    try {
      await page.evaluate(() => {
        if (window.screen) {
          window.resizeTo(window.screen.width, window.screen.height);
        }
      });
      console.log('✅ Browser window maximized');
    } catch (error) {
      console.log('⚠️ Browser maximize not available (OS limitation), continuing with test...');
    }
    
    // Step 1: Navigate to login page
    await navigateToLoginPage(page);
    await page.waitForTimeout(1200);
    await capture(page, testInfo, '01_login_page');
    
    // Step 2: Enter invalid username (incorrectUser)
    const usernameField = page.locator('input[id="username"]');
    await page.waitForTimeout(800);
    await usernameField.fill('incorrectUser');
    await page.waitForTimeout(800);
    await capture(page, testInfo, '02_invalid_username_entered');
    
    // Step 3: Enter valid password (Password123)
    const passwordField = page.locator('input[id="password"]');
    await page.waitForTimeout(800);
    await passwordField.fill('Password123');
    await page.waitForTimeout(800);
    await capture(page, testInfo, '03_password_entered');
    
    // Step 4: Click submit button
    const submitButton = page.locator('button#submit');
    await page.waitForTimeout(800);
    await submitButton.click();
    await page.waitForTimeout(1200);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    await capture(page, testInfo, '04_submit_clicked');
    
    // Step 5: Verify error message is displayed
    const errorMessage = page.locator('#error');
    await expect(errorMessage).toBeVisible();
    await page.waitForTimeout(800);
    await capture(page, testInfo, '05_error_message_displayed');
    
    // Step 6: Verify exact error message text
    const errorText = await errorMessage.textContent();
    expect(errorText?.trim()).toBe('Your username is invalid!');
    await page.waitForTimeout(600);
    await capture(page, testInfo, '06_error_message_verified');
  });

  test('TC-03: Negative Login Test - Invalid Password', async ({ page }, testInfo) => {
    // Maximize browser window (best effort - may not work on all OS)
    try {
      await page.evaluate(() => {
        if (window.screen) {
          window.resizeTo(window.screen.width, window.screen.height);
        }
      });
      console.log('✅ Browser window maximized');
    } catch (error) {
      console.log('⚠️ Browser maximize not available (OS limitation), continuing with test...');
    }
    
    // Step 1: Navigate to login page
    await navigateToLoginPage(page);
    await page.waitForTimeout(1200);
    await capture(page, testInfo, '01_login_page');
    
    // Step 2: Enter valid username (student)
    const usernameField = page.locator('input[id="username"]');
    await page.waitForTimeout(800);
    await usernameField.fill('student');
    await page.waitForTimeout(800);
    await capture(page, testInfo, '02_username_entered');
    
    // Step 3: Enter invalid password (incorrectPassword)
    const passwordField = page.locator('input[id="password"]');
    await page.waitForTimeout(800);
    await passwordField.fill('incorrectPassword');
    await page.waitForTimeout(800);
    await capture(page, testInfo, '03_invalid_password_entered');
    
    // Step 4: Click submit button
    const submitButton = page.locator('button#submit');
    await page.waitForTimeout(800);
    await submitButton.click();
    await page.waitForTimeout(1200);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    await capture(page, testInfo, '04_submit_clicked');
    
    // Step 5: Verify error message is displayed
    const errorMessage = page.locator('#error');
    await expect(errorMessage).toBeVisible();
    await page.waitForTimeout(800);
    await capture(page, testInfo, '05_error_message_displayed');
    
    // Step 6: Verify exact error message text
    const errorText = await errorMessage.textContent();
    expect(errorText?.trim()).toBe('Your password is invalid!');
    await page.waitForTimeout(600);
    await capture(page, testInfo, '06_error_message_verified');
  });
});
