#!/usr/bin/env node

/**
 * Setup Verification Script for Music App
 * Run this to verify your environment is ready
 */

const fs = require('fs');
const path = require('path');

console.log('\n🎵 Music App - Setup Verification\n');

const checks = [];

// Check 1: Node version
console.log('Checking Node.js version...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
if (majorVersion >= 18) {
  checks.push({ name: 'Node.js version', status: '✅', detail: nodeVersion });
} else {
  checks.push({ name: 'Node.js version', status: '❌', detail: `${nodeVersion} (Need 18+)` });
}

// Check 2: package.json exists
console.log('Checking package.json...');
const packageJsonPath = path.join(__dirname, 'package.json');
if (fs.existsSync(packageJsonPath)) {
  checks.push({ name: 'package.json', status: '✅', detail: 'Found' });
} else {
  checks.push({ name: 'package.json', status: '❌', detail: 'Not found' });
}

// Check 3: node_modules exists
console.log('Checking dependencies...');
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  checks.push({ name: 'Dependencies installed', status: '✅', detail: 'node_modules found' });
} else {
  checks.push({ name: 'Dependencies installed', status: '❌', detail: 'Run: npm install' });
}

// Check 4: .env.local exists
console.log('Checking environment file...');
const envPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
  checks.push({ name: '.env.local', status: '✅', detail: 'Found' });
} else {
  checks.push({ name: '.env.local', status: '❌', detail: 'Create .env.local file' });
}

// Check 5: Upload directories
console.log('Checking upload directories...');
const audioDir = path.join(__dirname, 'public', 'uploads', 'audio');
const coversDir = path.join(__dirname, 'public', 'uploads', 'covers');

if (fs.existsSync(audioDir) && fs.existsSync(coversDir)) {
  checks.push({ name: 'Upload directories', status: '✅', detail: 'Found' });
} else {
  checks.push({ name: 'Upload directories', status: '⚠️', detail: 'Will be created on first upload' });
}

// Check 6: Required files
console.log('Checking required files...');
const requiredFiles = [
  'app/layout.tsx',
  'app/page.tsx',
  'lib/mongodb.ts',
  'components/player/MusicPlayer.tsx',
];

let allFilesExist = true;
for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(__dirname, file))) {
    allFilesExist = false;
    break;
  }
}

if (allFilesExist) {
  checks.push({ name: 'Core application files', status: '✅', detail: 'All present' });
} else {
  checks.push({ name: 'Core application files', status: '❌', detail: 'Some files missing' });
}

// Display results
console.log('\n📋 Verification Results:\n');
console.log('━'.repeat(70));

checks.forEach(check => {
  console.log(`${check.status} ${check.name.padEnd(30)} ${check.detail}`);
});

console.log('━'.repeat(70));

// Final recommendation
const allPassed = checks.every(check => check.status === '✅' || check.status === '⚠️');

if (allPassed) {
  console.log('\n✨ Your setup looks good! Ready to start:\n');
  console.log('   1. Ensure MongoDB is running');
  console.log('   2. Run: npm run dev');
  console.log('   3. Open: http://localhost:3000\n');
  console.log('📚 Check QUICKSTART.md for detailed instructions\n');
} else {
  console.log('\n⚠️  Please fix the issues above before starting.\n');
  console.log('Common fixes:');
  console.log('   - Run: npm install');
  console.log('   - Create .env.local file (see README.md)');
  console.log('   - Ensure all files are present\n');
}
