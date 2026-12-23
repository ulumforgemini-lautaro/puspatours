(function (root) {
  'use strict';

  /**
   * Konfigurasi tunggal landing page.
   * Ganti nilai bertanda [ISI: ...] dengan data bisnis yang sebenarnya.
   */
  const config = Object.freeze({
    // Nama brand untuk logo teks, footer, dan copyright.
    brandName: 'Puspa Tours',
    // Nomor WhatsApp format internasional tanpa tanda "+", contoh: '6281234567890'.
    whatsappNumber: '6281772825959',
  });

  root.TRAVEL_JOGJA_CONFIG = config;

  if (typeof module === 'object' && module.exports) {
    module.exports = config;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
