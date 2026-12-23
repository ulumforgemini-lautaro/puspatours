'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const configPath = require.resolve('../src/config.js');
const waPath = require.resolve('../src/whatsapp.js');

function loadWithDefaultConfig() {
  delete require.cache[configPath];
  delete require.cache[waPath];
  delete globalThis.TRAVEL_JOGJA_CONFIG;
  require(configPath);
  return require(waPath);
}

function loadWithConfig(overrides) {
  const defaults = loadWithDefaultConfig();
  const base = require(configPath);
  globalThis.TRAVEL_JOGJA_CONFIG = Object.freeze({ ...base, ...overrides });
  delete require.cache[waPath];
  return require(waPath);
}

test.after(() => {
  delete require.cache[configPath];
  delete require.cache[waPath];
  delete globalThis.TRAVEL_JOGJA_CONFIG;
});

test('nomor placeholder tidak dianggap terkonfigurasi', () => {
  const wa = loadWithConfig({ whatsappNumber: '[ISI: nomor WhatsApp]' });

  assert.equal(wa.isConfigured(), false);
  assert.equal(wa.getDisplayNumber(), '[ISI: nomor WhatsApp]');
  assert.equal(wa.buildUrl('Halo Jogja'), 'https://wa.me/?text=Halo%20Jogja');
});

test('nomor placeholder yang kebetulan berisi angka tetap ditolak', () => {
  const wa = loadWithConfig({ whatsappNumber: '[ISI: 628123456789]' });

  assert.equal(wa.isConfigured(), false);
  assert.equal(wa.buildUrl('Tes'), 'https://wa.me/?text=Tes');
});

test('nomor valid dinormalisasi menjadi tautan wa.me', () => {
  const wa = loadWithConfig({ whatsappNumber: '+62 812-0000-0000' });

  assert.equal(wa.isConfigured(), true);
  assert.equal(wa.getDisplayNumber(), '+62 812-0000-0000');
  assert.equal(
    wa.buildUrl('Halo Jogja'),
    'https://wa.me/6281200000000?text=Halo%20Jogja'
  );
});

test('nomor lokal berawalan 0 diubah ke kode negara 62', () => {
  const wa = loadWithConfig({ whatsappNumber: '0812-0000-0000' });

  assert.equal(wa.isConfigured(), true);
  assert.equal(wa.normalizeNumber('0812-0000-0000'), '6281200000000');
  assert.equal(wa.getDisplayNumber(), '+62 812-0000-0000');
  assert.equal(
    wa.buildUrl('Tes'),
    'https://wa.me/6281200000000?text=Tes'
  );
});

test('nomor bukan Indonesia atau terlalu pendek ditolak', () => {
  const wa = loadWithConfig({ whatsappNumber: '1234567890' });
  assert.equal(wa.isConfigured(), false);

  const short = loadWithConfig({ whatsappNumber: '08123' });
  assert.equal(short.isConfigured(), false);
});

test('pesan planner memuat nomor paket, tanggal, dan jumlah orang', () => {
  const wa = loadWithDefaultConfig();

  const paket2 = wa.buildPlannerMessage({
    package: '2',
    date: '2026-12-24',
    people: '4',
  });
  const paket7 = wa.buildPlannerMessage({
    package: '7',
    date: '',
    people: '0',
  });

  assert.match(paket2, /^Halo Puspa Tours, saya ingin bertanya tentang Paket 2 di Jogja\./);
  assert.match(paket2, /Tanggal jalan: Kamis, 24 Desember 2026/);
  assert.match(paket2, /Jumlah orang: 4 orang/);
  assert.match(paket7, /^Halo Puspa Tours, saya ingin bertanya tentang Paket 7 di Jogja\./);
  assert.match(paket7, /Tanggal jalan: belum ditentukan/);
  assert.match(paket7, /Jumlah orang: 1 orang/);
  assert.notEqual(paket2, paket7);

  const fallback = wa.buildPlannerMessage({ package: '12' });
  assert.match(fallback, /^Halo Puspa Tours, saya ingin bertanya tentang Paket 1 di Jogja\./);
});

test('pesan planner ter-encode dengan benar di URL', () => {
  const wa = loadWithConfig({ whatsappNumber: '6281200000000' });
  const message = wa.buildPlannerMessage({
    package: '5',
    date: '2026-12-24',
    people: '3',
  });
  const url = wa.buildUrl(message);

  assert.ok(url.startsWith('https://wa.me/6281200000000?text='));
  assert.equal(new URL(url).searchParams.get('text'), message);
  assert.match(url, /%0A/);
});

test('index.html memuat navbar Paket Wisata & Kontak dan 9 paket tanpa menanam tautan wa.me', () => {
  const srcDir = path.join(__dirname, '..', 'src');
  function collectSvelte(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) files.push(...collectSvelte(full));
      else if (entry.name.endsWith('.svelte')) files.push(fs.readFileSync(full, 'utf8'));
    }
    return files;
  }
  const html = collectSvelte(srcDir).join('\n');

  assert.ok(html.includes('href="#paket-wisata"'));
  assert.ok(html.includes('href="#kontak"'));
  assert.ok(html.includes('>Paket Wisata</a>'));
  assert.ok(html.includes('>Kontak</a>'));
  assert.ok(html.includes('data-wa-message='));
  assert.equal(html.includes('wa.me'), false);
  assert.equal(html.includes('id="sewa-mobil"'), false);
  assert.equal(html.includes('id="planner-service"'), false);
  assert.ok(html.includes('id="planner-package"'));

  const packageLinks = html.match(/data-wa-message="Halo Puspa Tours, saya ingin bertanya tentang Paket \d+ di Jogja\."/g) || [];
  assert.equal(packageLinks.length, 9);

  const staticMessages = [...html.matchAll(/data-wa-message="([^"]+)"/g)].map((match) => match[1]);
  assert.ok(staticMessages.length >= 11);
  assert.ok(staticMessages.every((message) => message.startsWith('Halo Puspa Tours')));
  assert.ok(html.includes('id="back-to-top"'));
  assert.ok(html.includes('aria-label="Kembali ke atas"'));
  assert.ok(html.includes('Chat Wanda via WhatsApp'));
  assert.ok(html.includes('Contact Person:'));
  assert.ok(html.includes('Wanda'));
  assert.ok(html.includes('Goa Pindul'));
  assert.ok(html.includes('Keraton'));
  assert.ok(html.includes('Ibarbo Park'));
  assert.ok(html.includes('Negeri Sayur Sukomakmur'));
});
