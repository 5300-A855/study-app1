const fs = require("node:fs");
const path = require("node:path");

const manifestPath = path.join("android", "app", "src", "main", "AndroidManifest.xml");
const gradlePath = path.join("android", "app", "build.gradle");
const rawResourcesPath = path.join("android", "app", "src", "main", "res", "raw");
const androidSourceRoot = path.join("android", "app", "src", "main", "java");
const manifestPermission = '<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />';
const appVersion = require("../package.json").version;
const appId = require("../capacitor.config.json").appId;
const version = appVersion.match(/^(\d+)\.(\d+)\.(\d+)$/);

if (!version) throw new Error(`Expected a semantic app version, received: ${appVersion}`);
if (!fs.existsSync(manifestPath)) throw new Error(`Android manifest not found: ${manifestPath}`);
if (!fs.existsSync(gradlePath)) throw new Error(`Android Gradle file not found: ${gradlePath}`);
fs.mkdirSync(rawResourcesPath, { recursive: true });
const appPackagePath = path.join(androidSourceRoot, ...appId.split("."));
const mainActivityPath = path.join(appPackagePath, "MainActivity.java");
const ringtonePluginPath = path.join(appPackagePath, "RingtonePickerPlugin.java");
if (!fs.existsSync(mainActivityPath)) throw new Error(`Android MainActivity not found: ${mainActivityPath}`);
const nativePlugin = fs.readFileSync(path.join(__dirname, "..", "native", "RingtonePickerPlugin.java"), "utf8")
  .replace("package com.mystudy.app;", `package ${appId};`);
fs.mkdirSync(appPackagePath, { recursive: true });
fs.writeFileSync(ringtonePluginPath, nativePlugin);
let mainActivity = fs.readFileSync(mainActivityPath, "utf8");
if (!mainActivity.includes("registerPlugin(RingtonePickerPlugin.class);")) {
  const onCreateCall = /super\.onCreate\s*\(\s*savedInstanceState\s*\)\s*;/;
  if (onCreateCall.test(mainActivity)) {
    mainActivity = mainActivity.replace(onCreateCall, "registerPlugin(RingtonePickerPlugin.class);\n        $&");
  } else {
    const classDeclaration = /(public\s+class\s+MainActivity\s+extends\s+BridgeActivity\s*\{)/;
    if (!classDeclaration.test(mainActivity)) throw new Error("Android MainActivity has no supported class declaration");
    if (!mainActivity.includes("import android.os.Bundle;")) {
      mainActivity = mainActivity.replace(/^(package\s+[^;]+;)/m, "$1\n\nimport android.os.Bundle;");
    }
    mainActivity = mainActivity.replace(
      classDeclaration,
      "$1\n    @Override\n    protected void onCreate(Bundle savedInstanceState) {\n        registerPlugin(RingtonePickerPlugin.class);\n        super.onCreate(savedInstanceState);\n    }\n"
    );
  }
  fs.writeFileSync(mainActivityPath, mainActivity);
}

const sampleRate = 22050;
const duration = 0.8;
const sampleCount = Math.floor(sampleRate * duration);
const wav = Buffer.alloc(44 + sampleCount * 2);
wav.write("RIFF", 0);
wav.writeUInt32LE(wav.length - 8, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(sampleRate, 24);
wav.writeUInt32LE(sampleRate * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(sampleCount * 2, 40);
for (let index = 0; index < sampleCount; index += 1) {
  const time = index / sampleRate;
  const fade = Math.min(1, time * 25, (duration - time) * 4);
  const tone = Math.sin(2 * Math.PI * 880 * time) + 0.45 * Math.sin(2 * Math.PI * 1175 * time);
  wav.writeInt16LE(Math.round(tone * fade * 7000), 44 + index * 2);
}
fs.writeFileSync(path.join(rawResourcesPath, "study_chime.wav"), wav);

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
