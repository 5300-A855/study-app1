const fs = require("node:fs");
const path = require("node:path");

const manifestPath = path.join("android", "app", "src", "main", "AndroidManifest.xml");
const gradlePath = path.join("android", "app", "build.gradle");
const manifestPermission = '<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />';
const appVersion = require("../package.json").version;
const version = appVersion.match(/^(\d+)\.(\d+)\.(\d+)$/);

if (!version) throw new Error(`Expected a semantic app version, received: ${appVersion}`);
if (!fs.existsSync(manifestPath)) throw new Error(`Android manifest not found: ${manifestPath}`);
if (!fs.existsSync(gradlePath)) throw new Error(`Android Gradle file not found: ${gradlePath}`);

const manifest = fs.readFileSync(manifestPath, "utf8");
const openingTag = manifest.match(/<manifest\b[^>]*>/);
if (!openingTag) throw new Error("Android manifest has no opening <manifest> tag");
if (!manifest.includes(manifestPermission)) {
  fs.writeFileSync(manifestPath, manifest.replace(openingTag[0], `${openingTag[0]}\n    ${manifestPermission}`));
}

const [major, minor, patch] = version.slice(1).map(Number);
if (minor >= 1000 || patch >= 1000) throw new Error("Android version requires minor and patch values below 1000");
const versionCode = major * 1000000 + minor * 1000 + patch;
if (!Number.isSafeInteger(versionCode) || versionCode > 2100000000) {
  throw new Error(`Android version code is out of range: ${versionCode}`);
}
const gradle = fs.readFileSync(gradlePath, "utf8");
if (!/^\s*versionCode\s+\d+\s*$/m.test(gradle) || !/^\s*versionName\s+["'][^"']+["']\s*$/m.test(gradle)) {
  throw new Error("Android Gradle file is missing versionCode or versionName");
}

const updatedGradle = gradle
  .replace(/^\s*versionCode\s+\d+\s*$/m, `        versionCode ${versionCode}`)
  .replace(/^\s*versionName\s+["'][^"']+["']\s*$/m, `        versionName "${appVersion}"`);
fs.writeFileSync(gradlePath, updatedGradle);
