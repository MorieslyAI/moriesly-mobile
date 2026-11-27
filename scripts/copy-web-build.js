const fs = require('fs');
const path = require('path');

// ─── Arg Parsing ────────────────────────────────────────────────────────────
// Usage:
//   node scripts/copy-web-build.js --src ../../MorieslyRevamp/dist
// Default:
//   ../../moriesly-apps/dist
function readArgValue(flag) {
  const idx = process.argv.indexOf(flag);
  if (idx === -1) return null;
  const val = process.argv[idx + 1];
  if (!val || val.startsWith('--')) return null;
  return val;
}

const srcArg = readArgValue('--src') || readArgValue('--from');

// Paths
const webBuildDir = srcArg
  ? path.resolve(__dirname, srcArg)
  : path.join(__dirname, '../../moriesly-apps/dist');
const mobileWwwDir = path.join(__dirname, '../www');

// Function to copy directory recursively
function copyDirectory(src, dest) {
  // Create destination directory if it doesn't exist
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  // Read source directory
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      // Recursively copy subdirectory
      copyDirectory(srcPath, destPath);
    } else {
      // Copy file
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Main execution
console.log('📦 Copying web build to mobile wrapper...');

try {
  // Check if web build exists
  if (!fs.existsSync(webBuildDir)) {
    console.error('❌ Error: Web build not found at', webBuildDir);
    console.log('💡 Run "npm run build:web" first to build the web app.');
    process.exit(1);
  }

  // Remove old www directory if exists
  if (fs.existsSync(mobileWwwDir)) {
    console.log('🗑️  Removing old build...');
    fs.rmSync(mobileWwwDir, { recursive: true, force: true });
  }

  // Copy web build to www
  console.log('📋 Copying files from moriesly-apps/dist to www...');
  copyDirectory(webBuildDir, mobileWwwDir);

  console.log('✅ Web build successfully copied to mobile wrapper!');
  console.log('📁 Files copied to:', mobileWwwDir);
} catch (error) {
  console.error('❌ Error during copy:', error.message);
  process.exit(1);
}
