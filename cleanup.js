#!/usr/bin/env node
/**
 * Cleanup Script
 * Clears screenshots and report files before running tests
 * This helps manage storage and ensures fresh reports
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Define directories to clean
const dirs = [
  path.join(__dirname, 'test-results', 'screenshots'),
  path.join(__dirname, 'playwright-report')
];

// Define files to clean
const files = [
  path.join(__dirname, 'test-results', 'extent-report.html'),
  path.join(__dirname, 'test-results', 'results.json')
];

// Function to remove directory recursively
function removeDir(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.readdirSync(dirPath).forEach(file => {
      const filePath = path.join(dirPath, file);
      if (fs.lstatSync(filePath).isDirectory()) {
        removeDir(filePath);
      } else {
        fs.unlinkSync(filePath);
      }
    });
    fs.rmdirSync(dirPath);
    console.log(`✅ Cleaned: ${dirPath}`);
  }
}

// Function to remove file
function removeFile(filePath) {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`✅ Deleted: ${filePath}`);
  }
}

// Execute cleanup
console.log('\n🧹 Starting cleanup...\n');

// Clean directories
dirs.forEach(dir => removeDir(dir));

// Clean files
files.forEach(file => removeFile(file));

console.log('\n✨ Cleanup complete! Storage optimized.\n');
