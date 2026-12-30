#!/usr/bin/env node
/**
 * 一键从上游 blackmatrix7/ios_rule_script 合并同步最新 ChinaMax.list（123,000+ 条）
 * 用法：node scripts/sync_chinamax.mjs
 */
import fs from 'fs';
import path from 'path';
import http from 'http';
import https from 'https';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '..', 'ChinaMax.list');
const PROXY = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || 'http://127.0.0.1:7897';

function fetchRaw(urlPath) {
  return new Promise((resolve, reject) => {
    const u = new URL(PROXY);
    const req = http.request({
      host: u.hostname,
      port: Number(u.port || 7897),
      method: 'CONNECT',
      path: 'raw.githubusercontent.com:443',
    });
    req.on('connect', (_r, sock) => {
      const s = https.request(
        {
          host: 'raw.githubusercontent.com',
          path: urlPath,
          socket: sock,
          agent: false,
          servername: 'raw.githubusercontent.com',
          headers: { 'Accept-Encoding': 'identity' },
        },
        (sr) => {
          if (sr.statusCode !== 200) return reject(new Error(`HTTP ${sr.statusCode} ${urlPath}`));
          const cs = [];
          sr.on('data', (c) => cs.push(c));
          sr.on('end', () => resolve(Buffer.concat(cs).toString('utf8')));
        }
      );
      s.on('error', reject);
      s.end();
    });
    req.on('error', reject);
    req.end();
  });
}

const base = '/blackmatrix7/ios_rule_script/master/rule/Loon/ChinaMax/';
const [mainTxt, domTxt] = await Promise.all([
  fetchRaw(base + 'ChinaMax.list'),
  fetchRaw(base + 'ChinaMax_Domain.list'),
]);

const parse = (t) =>
  t.split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#') && !s.startsWith(';'));

const mainRules = parse(mainTxt);
const domRules = parse(domTxt).map((l) =>
  /^(DOMAIN|DOMAIN-SUFFIX|DOMAIN-KEYWORD|IP-CIDR|IP-CIDR6|IP-ASN|USER-AGENT|GEOIP),/i.test(l)
    ? l
    : 'DOMAIN-SUFFIX,' + l.replace(/^\.+/, '')
);

const seen = new Set();
const merged = [];
for (const r of [...mainRules, ...domRules]) {
  const k = r.toLowerCase();
  if (!seen.has(k)) {
    seen.add(k);
    merged.push(r);
  }
}

if (merged.length < 50000) {
  throw new Error(`Sanity check failed: rule count too low (${merged.length})`);
}

const today = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
const header = [
  '# 名称：中国大陆全量直连规则大库（ChinaMax）',
  '# 维护者：WansenSpace（同步上游 blackmatrix7/ios_rule_script ChinaMax + ChinaMax_Domain 合并生成）',
  `# 更新日期：${today}`,
  '# 用法：手机 Loon 保持 tag=ChinaMax.lsr，策略选择 DIRECT，排在 GeoIP_CN.list 之前',
];

fs.writeFileSync(OUT_FILE, [...header, '', ...merged, ''].join('\n'), 'utf8');
console.log(`Synced ChinaMax.list successfully: ${merged.length} rules (${today})`);
