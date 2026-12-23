  <!-- Sticky actions: back-to-top di atas, WhatsApp di bawah -->
  <button
    type="button"
    id="back-to-top"
    class="back-to-top fixed bottom-20 right-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-secondary-300 bg-secondary-50 text-primary-900 shadow-[0_14px_34px_-14px_rgba(13,32,25,0.55)] hover:border-primary-200 hover:bg-white sm:bottom-24 sm:right-7 sm:h-14 sm:w-14"
    aria-label="Kembali ke atas"
  >
    <svg class="h-5 w-5 sm:h-[22px] sm:w-[22px]" aria-hidden="true"><use href="#i-arrow-up"/></svg>
  </button>

  <a
    href="#kontak"
    class="fixed bottom-5 right-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-700 text-white shadow-[0_18px_40px_-14px_rgba(13,32,25,0.75)] ring-1 ring-white/20 transition duration-300 hover:-translate-y-0.5 hover:bg-primary-600 sm:bottom-7 sm:right-7 sm:h-14 sm:w-14"
    data-wa-message="Halo Puspa Tours, saya ingin bertanya tentang paket wisata di Jogja."
  >
    <svg class="h-[22px] w-[22px] sm:h-6 sm:w-6" aria-hidden="true"><use href="#i-whatsapp"/></svg>
    <span class="sr-only">Chat Wanda via WhatsApp</span>
  </a>

  <!-- Toast: peringatan nomor WhatsApp belum dikonfigurasi -->
  <div id="toast" class="toast fixed inset-x-4 bottom-6 z-[70] mx-auto hidden max-w-md items-start gap-3 rounded-2xl border border-secondary-700 bg-secondary-950 px-4 py-3.5 text-sm leading-relaxed text-secondary-50 shadow-soft" role="status" aria-live="polite" aria-atomic="true">
    <svg class="mt-0.5 h-5 w-5 shrink-0 text-primary-300" aria-hidden="true"><use href="#i-info"/></svg>
    <span id="toast-message"></span>
  </div>

