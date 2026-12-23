    <!-- PLANNER -->
    <div id="rencana" class="relative z-30 mx-auto -mt-24 max-w-[1180px] scroll-mt-6 px-5 sm:px-8 lg:-mt-28">
      <form
        id="trip-planner"
        class="grid grid-cols-1 rounded-[30px] border border-secondary-200/80 bg-secondary-50 p-2.5 shadow-soft lg:grid-cols-[1.15fr_1.1fr_0.9fr_auto] lg:items-center lg:rounded-full lg:p-2.5"
        aria-label="Rencanakan paket wisata via WhatsApp"
      >
        <div class="flex items-center gap-3.5 rounded-[22px] px-3.5 py-3 lg:px-5">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-700" aria-hidden="true">
            <svg class="h-5 w-5"><use href="#i-ticket"/></svg>
          </span>
          <div class="min-w-0 flex-1">
            <label for="planner-package" class="block text-[10px] font-bold uppercase tracking-[0.18em] text-secondary-600">Pilih Paket</label>
            <select id="planner-package" name="package" class="mt-0.5 w-full cursor-pointer appearance-none truncate border-0 bg-transparent p-0 pr-1 text-sm font-bold text-secondary-900">
              <option value="1">Paket 1</option>
              <option value="2">Paket 2</option>
              <option value="3">Paket 3</option>
              <option value="4">Paket 4</option>
              <option value="5">Paket 5</option>
              <option value="6">Paket 6</option>
              <option value="7">Paket 7</option>
              <option value="8">Paket 8</option>
              <option value="9">Paket 9</option>
            </select>
          </div>
          <svg class="h-4 w-4 shrink-0 text-secondary-400" aria-hidden="true"><use href="#i-chevron-down"/></svg>
        </div>

        <div class="flex items-center gap-3.5 border-t border-secondary-200/70 px-3.5 py-3 lg:border-l lg:border-t-0 lg:px-5">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-700" aria-hidden="true">
            <svg class="h-5 w-5"><use href="#i-calendar"/></svg>
          </span>
          <div class="min-w-0 flex-1">
            <label for="planner-date" class="block text-[10px] font-bold uppercase tracking-[0.18em] text-secondary-600">Tanggal jalan</label>
            <input id="planner-date" name="date" type="date" class="mt-0.5 block w-full min-w-0 cursor-pointer appearance-none border-0 bg-transparent p-0 text-sm font-bold text-secondary-900">
          </div>
        </div>

        <div class="flex items-center gap-3.5 border-t border-secondary-200/70 px-3.5 py-3 lg:border-l lg:border-t-0 lg:px-5">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-700" aria-hidden="true">
            <svg class="h-5 w-5"><use href="#i-users"/></svg>
          </span>
          <div class="min-w-0 flex-1">
            <label for="planner-people" class="block text-[10px] font-bold uppercase tracking-[0.18em] text-secondary-600">Jumlah orang</label>
            <input id="planner-people" name="people" type="number" min="1" step="1" value="2" inputmode="numeric" class="mt-0.5 block w-full min-w-0 border-0 bg-transparent p-0 text-sm font-bold text-secondary-900">
          </div>
        </div>

        <a
          id="planner-cta"
          href="#kontak"
          class="btn btn-primary mt-2 min-h-[54px] w-full px-6 lg:mt-0 lg:w-auto"
          data-wa-planner
        >
          <svg class="h-[18px] w-[18px]" aria-hidden="true"><use href="#i-whatsapp"/></svg>
          Tanya via WhatsApp
        </a>
      </form>
    </div>
