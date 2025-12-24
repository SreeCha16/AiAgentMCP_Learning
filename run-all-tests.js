#!/usr/bin/env node
/**
 * Complete Test Execution Script
 * 1. Cleans up old screenshots and reports (storage management)
 * 2. Runs Playwright tests with slow motion for visibility
 * 3. Generates the extent-style HTML report with embedded screenshots
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('\n' + '='.repeat(70));
console.log('🚀 PLAYWRIGHT LOGIN TEST EXECUTION');
console.log('='.repeat(70) + '\n');

// Step 1: Cleanup
console.log('📋 STEP 1: Cleaning up old test results and screenshots...\n');
try {
  execSync('node cleanup.js', { cwd: __dirname, stdio: 'inherit' });
} catch (error) {
  console.error('⚠️  Cleanup encountered an issue, but continuing...');
}

// Step 2: Run Tests in headed mode with slow motion
console.log('\n' + '='.repeat(70));
console.log('🧪 STEP 2: Running tests in slow motion (headed mode for visibility)...');
console.log('   🔍 Browser will maximize');
console.log('   ⏱️  Each action has deliberate delays');
console.log('   📸 Screenshots captured at each step\n');
console.log('='.repeat(70) + '\n');

try {
  // Run tests in headed mode with slomo
  execSync('npx playwright test --headed --headed --slomo=500', { 
    cwd: __dirname, 
    stdio: 'inherit' 
  });
} catch (error) {
  console.log('\n⚠️  Tests completed (some may have failed)');
}

// Step 3: Generate Report
console.log('\n' + '='.repeat(70));
console.log('📊 STEP 3: Generating Extent-style HTML report...\n');
console.log('='.repeat(70) + '\n');

try {
  execSync('node generate-report.js', { cwd: __dirname, stdio: 'inherit' });
} catch (error) {
  console.error('❌ Report generation failed:', error.message);
  process.exit(1);
}

// Step 4: Success message
console.log('\n' + '='.repeat(70));
console.log('✅ TEST EXECUTION COMPLETE!');
console.log('='.repeat(70));
console.log('\n📄 Report Location:');
console.log(`   📊 ${path.join(__dirname, 'test-results', 'extent-report.html')}`);
console.log('\n📸 Screenshots Location:');
console.log(`   🖼️  ${path.join(__dirname, 'test-results', 'screenshots')}`);
console.log('\n💡 Tip: Open the report in your browser to view all test steps with screenshots!\n');
console.log('='.repeat(70) + '\n');
