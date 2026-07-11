/**
 * External link checker for the Editorial Design curriculum.
 * Reads all Markdown files, extracts URLs, and checks HTTP status.
 * Usage: node scripts/check-links.js
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const ROOT = path.resolve(__dirname, '..');
const EXCLUDE_DIRS = ['node_modules', '.git', '_site'];
const TIMEOUT = 10000;
const REPORT = [];

function getAllMdFiles(dir) {
  let results = [];
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory() && !EXCLUDE_DIRS.includes(entry.name) && !entry.name.startsWith('.')) {
        results = results.concat(getAllMdFiles(full));
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        results.push(full);
      }
    }
  } catch {}
  return results;
}

function extractUrls(content) {
  const urlRegex = /https?:\/\/[^\s)"'}\]>]+/g;
  return [...new Set(content.match(urlRegex) || [])];
}

function checkUrl(url) {
  return new Promise((resolve) => {
    try {
      const client = url.startsWith('https') ? https : http;
      const req = client.get(url, { timeout: TIMEOUT, headers: { 'User-Agent': 'LinkChecker/1.0' } }, (res) => {
        const status = res.statusCode;
        const location = res.headers.location;
        res.resume();
        if (status >= 300 && status < 400 && location) {
          resolve({ url, status, redirect: location });
        } else {
          resolve({ url, status });
        }
      });
      req.on('error', (err) => resolve({ url, status: 0, error: err.message }));
      req.on('timeout', () => { req.destroy(); resolve({ url, status: 0, error: 'timeout' }); });
    } catch (err) {
      resolve({ url, status: 0, error: err.message });
    }
  });
}

async function main() {
  console.log('🔗 Checking links in Markdown files...\n');
  const files = getAllMdFiles(ROOT);
  console.log(`Found ${files.length} Markdown files\n`);

  const allUrls = [];
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8');
    const urls = extractUrls(content);
    const relative = path.relative(ROOT, file);
    for (const url of urls) {
      allUrls.push({ file: relative, url });
    }
  }

  console.log(`Found ${allUrls.length} URLs to check\n`);

  let checked = 0;
  const results = [];
  const CHUNK = 5;

  for (let i = 0; i < allUrls.length; i += CHUNK) {
    const chunk = allUrls.slice(i, i + CHUNK);
    const promises = chunk.map(({ file, url }) =>
      checkUrl(url).then((result) => ({ file, ...result }))
    );
    const chunkResults = await Promise.all(promises);
    results.push(...chunkResults);

    chunkResults.forEach(({ file, url, status, error, redirect }) => {
      checked++;
      const icon = status >= 200 && status < 400 ? '✓' : status === 0 ? '✗' : '⚠';
      const detail = error ? `(${error})` : status >= 300 && status < 400 ? `→ ${redirect}` : `(${status})`;
      console.log(`${icon} [${checked}/${allUrls.length}] ${status} ${url}`);
      if (error || status === 0 || status >= 400) {
        REPORT.push({ file, url, status, error, redirect });
      }
    });
  }

  console.log(`\n✅ Done. ${allUrls.length} URLs checked.`);
  
  if (REPORT.length > 0) {
    console.log(`⚠ ${REPORT.length} issues found:\n`);
    REPORT.forEach((r) => {
      console.log(`  ✗ ${r.status} ${r.url} (${r.file})${r.error ? ' - ' + r.error : ''}`);
    });
    fs.writeFileSync(path.join(ROOT, 'link-check-report.json'), JSON.stringify(REPORT, null, 2));
    console.log('\nReport saved to link-check-report.json');
  } else {
    console.log('✅ No issues found.');
    fs.writeFileSync(path.join(ROOT, 'link-check-report.json'), JSON.stringify([], null, 2));
  }
}

main().catch(console.error);
