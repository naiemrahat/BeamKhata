// প্রতিটা build-এ নতুন ভার্সন নম্বর — যাতে নতুন APK পুরনোটার উপরে আপডেট হিসেবে বসে
const fs = require('fs');
const run = parseInt(process.env.GITHUB_RUN_NUMBER || '1', 10);
const code = 100 + run;
const name = `1.${run}`;
const f = 'android/app/build.gradle';
let g = fs.readFileSync(f, 'utf8');
g = g.replace(/versionCode\s+\d+/, `versionCode ${code}`).replace(/versionName\s+"[^"]*"/, `versionName "${name}"`);
fs.writeFileSync(f, g);
fs.writeFileSync('www/version.js', `window.APP_VERSION='${name}';\n`);
console.log('version', name, code);
