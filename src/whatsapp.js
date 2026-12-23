(function (root, factory) {
  'use strict';

  const api = factory(root.TRAVEL_JOGJA_CONFIG || {});
  root.TravelJogjaWhatsApp = api;

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function createWhatsAppApi(config) {
  'use strict';

  const PLACEHOLDER_NUMBER = '[ISI: nomor WhatsApp]';
  const dateFormatter = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  function normalizeNumber(value) {
    const digits = String(value == null ? '' : value).replace(/\D/g, '');
    // Nomor lokal yang diawali 0 diubah ke kode negara Indonesia (62).
    return digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  }

  function isConfigured() {
    const raw = String(config.whatsappNumber == null ? '' : config.whatsappNumber);
    const digits = normalizeNumber(raw);
    // Nomor Indonesia setelah normalisasi harus diawali 62 dan panjang wajar.
    return !raw.includes('[ISI:') && digits.startsWith('62') && digits.length >= 10 && digits.length <= 15;
  }

  function formatDisplayNumber(digits) {
    if (!digits.startsWith('62')) return `+${digits}`;

    const local = digits.slice(2);
    if (local.length <= 3) return `+62 ${local}`;
    if (local.length <= 7) return `+62 ${local.slice(0, 3)}-${local.slice(3)}`;
    return `+62 ${local.slice(0, 3)}-${local.slice(3, 7)}-${local.slice(7)}`;
  }

  function getDisplayNumber() {
    if (!isConfigured()) return PLACEHOLDER_NUMBER;
    return formatDisplayNumber(normalizeNumber(config.whatsappNumber));
  }

  /**
   * Satu-satunya tempat pembuatan tautan wa.me.
   * Saat nomor belum diisi, tautan tetap wa.me tanpa nomor (placeholder jelas)
   * dan UI menampilkan peringatan sebelum pengguna diarahkan keluar.
   */
  function buildUrl(message) {
    const text = encodeURIComponent(String(message == null ? '' : message));
    if (!isConfigured()) return `https://wa.me/?text=${text}`;
    return `https://wa.me/${normalizeNumber(config.whatsappNumber)}?text=${text}`;
  }

  function formatDateLabel(dateValue) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateValue || ''));
    if (!match) return 'belum ditentukan';

    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    if (Number.isNaN(date.getTime())) return 'belum ditentukan';

    return dateFormatter.format(date);
  }

  function normalizePackageNumber(value) {
    const packageNumber = Number.parseInt(value, 10);
    return Number.isInteger(packageNumber) && packageNumber >= 1 && packageNumber <= 9 ? packageNumber : 1;
  }

  function buildPlannerMessage(input) {
    const data = input || {};
    const packageNumber = normalizePackageNumber(data.package);
    const people = Math.max(1, Number.parseInt(data.people, 10) || 1);

    return [
      `Halo Puspa Tours, saya ingin bertanya tentang Paket ${packageNumber} di Jogja.`,
      '',
      `Tanggal jalan: ${formatDateLabel(data.date)}`,
      `Jumlah orang: ${people} orang`,
      '',
      'Mohon informasi ketersediaan dan detailnya. Terima kasih.',
    ].join('\n');
  }

  return Object.freeze({
    PLACEHOLDER_NUMBER,
    buildPlannerMessage,
    buildUrl,
    formatDateLabel,
    getDisplayNumber,
    isConfigured,
    normalizeNumber,
  });
});
