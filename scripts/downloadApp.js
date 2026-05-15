'use strict';

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

const RELEASES = {
  android: {
    url: 'https://github.com/saucelabs/my-demo-app-rn/releases/download/v1.3.0/Android.MyDemoAppRN.apk',
    filename: 'Android.MyDemoAppRN.apk',
  },
  ios: {
    url: 'https://github.com/saucelabs/my-demo-app-rn/releases/download/v1.3.0/iOS.MyDemoAppRN.app.zip',
    filename: 'iOS.MyDemoAppRN.app.zip',
  },
};

const APP_DIR = path.join(process.cwd(), 'app');

function ensureAppDir() {
  if (!fs.existsSync(APP_DIR)) {
    fs.mkdirSync(APP_DIR, { recursive: true });
  }
}

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    console.log(`Downloading: ${url}`);
    console.log(`Destination: ${destPath}`);

    const file = fs.createWriteStream(destPath);

    const protocol = url.startsWith('https') ? https : http;

    const request = protocol.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        fs.unlinkSync(destPath);
        console.log(`Redirected to: ${response.headers.location}`);
        return downloadFile(response.headers.location, destPath).then(resolve).catch(reject);
      }

      if (response.statusCode !== 200) {
        file.close();
        fs.unlinkSync(destPath);
        reject(new Error(`Failed to download: HTTP ${response.statusCode}`));
        return;
      }

      const totalSize = parseInt(response.headers['content-length'], 10);
      let downloadedSize = 0;

      response.on('data', (chunk) => {
        downloadedSize += chunk.length;
        if (totalSize) {
          const pct = ((downloadedSize / totalSize) * 100).toFixed(1);
          process.stdout.write(`\rProgress: ${pct}% (${downloadedSize}/${totalSize} bytes)`);
        }
      });

      response.pipe(file);

      file.on('finish', () => {
        console.log('\nDownload complete!');
        file.close(resolve);
      });
    });

    request.on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });

    file.on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });
  });
}

async function main() {
  ensureAppDir();

  const platform = process.argv[2] || 'android';
  const release = RELEASES[platform];

  if (!release) {
    console.error(`Unknown platform: ${platform}. Use 'android' or 'ios'`);
    process.exit(1);
  }

  const destPath = path.join(APP_DIR, release.filename);

  if (fs.existsSync(destPath)) {
    console.log(`App already exists at: ${destPath}`);
    console.log('Delete the file and re-run to re-download.');
    return;
  }

  try {
    await downloadFile(release.url, destPath);
    console.log(`\nApp downloaded successfully to: ${destPath}`);
  } catch (err) {
    console.error(`Download failed: ${err.message}`);
    console.log('\nManual download instructions:');
    console.log(`1. Visit: https://github.com/saucelabs/my-demo-app-rn/releases`);
    console.log(`2. Download: ${release.filename}`);
    console.log(`3. Place in: ${APP_DIR}`);
    process.exit(1);
  }
}

main();
