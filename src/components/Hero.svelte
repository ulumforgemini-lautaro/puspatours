    <section id="beranda" class="relative isolate overflow-hidden bg-primary-950">
      <img
        src="./assets/images/hero-prambanan.webp"
        alt=""
        width="2200"
        height="1467"
        fetchpriority="high"
        decoding="async"
        class="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      >
      <div class="absolute inset-0 -z-10 bg-primary-950/65 lg:bg-primary-950/20 lg:bg-gradient-to-r lg:from-primary-950 lg:via-primary-950/80 lg:to-primary-950/15" aria-hidden="true"></div>
      <div class="absolute inset-0 -z-10 bg-gradient-to-t from-primary-950 via-primary-950/15 to-primary-950/65" aria-hidden="true"></div>

      <header class="absolute inset-x-0 top-0 z-40">
        <div class="mx-auto flex max-w-shell items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12 lg:py-7">
          <a href="#beranda" class="on-dark inline-flex items-center gap-3 rounded-xl text-secondary-50">
            <img
              src="./assets/images/puspa_tours_favicon_32x32.png"
              alt=""
              width="32"
              height="32"
              decoding="async"
              class="h-8 w-8 shrink-0 object-contain"
            >
            <span class="flex flex-col">
              <span class="font-display text-[24px] leading-none tracking-[-0.01em] sm:text-[26px]" data-brand-name>Puspa Tours</span>
              <span class="mt-1 text-[9px] font-bold uppercase tracking-[0.34em] text-secondary-200/80">Yogyakarta</span>
            </span>
            <span class="sr-only">— kembali ke beranda</span>
          </a>

          <nav class="hidden items-center gap-1 rounded-full border border-white/50 bg-secondary-50/90 p-1.5 shadow-pill backdrop-blur-xl lg:flex" aria-label="Navigasi utama">
            <a href="#paket-wisata" class="nav-link" data-nav-target="paket-wisata">Paket Wisata</a>
            <a href="#kontak" class="btn btn-primary ml-1 min-h-[44px] px-6 py-2.5">Kontak</a>
          </nav>

          <button
            type="button"
            id="menu-toggle"
            class="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-secondary-50 text-primary-950 shadow-pill transition hover:bg-white lg:hidden"
            aria-controls="mobile-menu"
            aria-expanded="false"
            aria-label="Buka menu navigasi"
          >
            <svg id="menu-icon-open" class="h-5 w-5" aria-hidden="true"><use href="#i-menu"/></svg>
            <svg id="menu-icon-close" class="hidden h-5 w-5" aria-hidden="true"><use href="#i-close"/></svg>
          </button>
        </div>

        <div class="mx-auto max-w-shell px-5 pb-4 sm:px-8 lg:hidden">
          <div id="mobile-menu" class="hidden rounded-[26px] border border-secondary-200 bg-secondary-50 p-3 text-secondary-900 shadow-soft">
            <nav class="flex flex-col gap-1" aria-label="Navigasi seluler">
              <a href="#paket-wisata" class="rounded-2xl px-4 py-3.5 text-base font-semibold transition hover:bg-secondary-100 hover:text-primary-800">Paket Wisata</a>
              <a href="#kontak" class="btn btn-primary mt-2 w-full">Kontak</a>
            </nav>
          </div>
        </div>
      </header>

      <div class="relative mx-auto flex min-h-[760px] max-w-shell flex-col justify-center px-5 pb-44 pt-36 sm:px-8 sm:pt-40 lg:min-h-[850px] lg:px-12 lg:pb-48 lg:pt-44">
        <div class="on-dark max-w-[780px] rounded-2xl">
          <p class="eyebrow eyebrow-dot text-secondary-100/90" data-reveal>
            <svg class="h-4 w-4 text-primary-200" aria-hidden="true"><use href="#i-compass"/></svg>
            Explore Yogyakarta &amp; Sekitarnya
            <span class="hidden h-px w-10 bg-secondary-50/50 sm:inline-block" aria-hidden="true"></span>
          </p>
          <h1 class="mt-6 font-display text-[clamp(3rem,9vw,7rem)] leading-[0.95] tracking-[-0.02em] text-secondary-50" data-reveal style="--reveal-delay: 80ms">
            Jelajah Jogja,<br>
            <span class="italic text-primary-100">Tanpa Ribet.</span>
          </h1>
          <p class="mt-6 max-w-xl text-[15px] leading-relaxed text-secondary-100/85 sm:mt-7 sm:text-lg" data-reveal style="--reveal-delay: 160ms">
            Mulai dari hangatnya suasana pagi di Malioboro, megahnya Candi Prambanan, hingga serunya petualangan alam di Gunungkidul dan Kaliurang—kami siapkan itinerary terbaik, armada nyaman, serta pemandu lokal yang siap menemani setiap langkahmu. Tinggal pilih tanggal, kemas ransel, dan biarkan kami yang mengurus sisanya supaya liburanmu di Yogyakarta jadi lebih santai dan berkesan.
          </p>
          <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-9" data-reveal style="--reveal-delay: 240ms">
            <a
              href="#kontak"
              class="btn btn-cream min-h-[54px] px-7 text-[15px]"
              data-wa-message="Halo Puspa Tours, saya ingin bertanya tentang paket wisata di Jogja."
            >
              <svg class="h-[18px] w-[18px]" aria-hidden="true"><use href="#i-whatsapp"/></svg>
              Tanya Paket via WhatsApp
            </a>
            <a href="#paket-wisata" class="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-secondary-50 transition hover:text-primary-100">
              Lihat 9 Paket
              <svg class="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true"><use href="#i-arrow-down"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>

