// js/pages/dashboard.js

if (!window.Pages) window.Pages = {};

Pages.dashboard = {
  title: "Beranda",

  render() {
    const trx = (typeof DB !== "undefined" && DB.get) ? (DB.get("transaksi") || []) : [];
    const filterDate = this.selectedDate || new Date().toISOString().slice(0, 10);

    const dateTrx = trx.filter(t => t.tanggal === filterDate);

    const masuk = dateTrx
      .filter(t => t.tipe === "masuk")
      .reduce((a, t) => a + Number(t.jumlah || 0), 0);

    const keluar = dateTrx
      .filter(t => t.tipe === "keluar")
      .reduce((a, t) => a + Number(t.jumlah || 0), 0);

    const kasbon = (typeof DB !== "undefined" && DB.get) ? ((DB.get("kasbon") || []).reduce((a, k) => a + Number(k.sisaKasbon || 0), 0)) : 0;
    
    const terakhir = [...trx]
      .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
      .slice(0, 5);

    return `
      <div class="welcome-banner">
        <div>
          <h2>Welcome Admin Karta Leuwikidang! 👋</h2>
          <p>Ringkasan transaksi per Bulan.</p>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted);">Rekap Kas per Bulan:</span>
          <input type="date" value="${filterDate}" 
                 onchange="Pages.dashboard.changeDate(this.value)">
        </div>
      </div>

      <div class="grid-4">
        <div class="card card-stat">
        <div class="icon-dash">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up preview-icon"><path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/></svg>
        <small>Uang Masuk</small>
        </div>
          <b class="in">${typeof rupiah === 'function' ? rupiah(masuk) : masuk}</b>
        </div>
        <div class="card card-stat">
       <div class="icon-dash1">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-down preview-icon"><path d="M16 17h6v-6"/><path d="m22 17-8.5-8.5-5 5L2 7"/></svg>
        <small>Uang Keluar</small>
        </div>
          <b class="out">${typeof rupiah === 'function' ? rupiah(keluar) : keluar}</b>
        </div>
        <div class="card card-stat">

        <div class="icon-dash2">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-dollar-sign preview-icon"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>
        <small>Saldo Hari Ini</small>
        </div>


          <b>${typeof rupiah === 'function' ? rupiah(masuk - keluar) : (masuk - keluar)}</b>
        </div>
        <div class="card card-stat">
          <small>JUMLAH KASBON</small>
          <b style="color: var(--warning);">${typeof rupiah === 'function' ? rupiah(kasbon) : kasbon}</b>
        </div>
      </div>

      <!-- Container khusus dashboard desktop -->
      <div class="grid-2 grid-dashboard-desktop">
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <b>5 Transaksi Terakhir</b>
            <button class="btn btn-ghost small" onclick="app.navigate('transaksi')">Lihat Semua</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style="width: 5%; text-align: center;">No.</th>
                  <th style="width: 20%;">Tanggal</th>
                  <th style="width: 55%;">Keterangan</th>
                  <th class="num" style="width: 20%;">Jumlah</th>
                </tr>
              </thead>
              <tbody>
                ${terakhir.length ? terakhir.map((t, index) => `
                  <tr>
                    <td style="text-align: center; color: var(--text-muted);">${index + 1}</td>
                    <td style="white-space: nowrap;">${t.tanggal}</td>
                    <td>${typeof esc === 'function' ? esc(t.keterangan || t.kategori) : (t.keterangan || t.kategori)}</td>
                    <td class="num ${t.tipe === 'masuk' ? 'in' : 'out'}" style="white-space: nowrap;">
                      ${t.tipe === 'masuk' ? '+' : '-'}${typeof rupiah === 'function' ? rupiah(t.jumlah) : t.jumlah}
                    </td>
                  </tr>
                `).join('') : (typeof emptyRow === 'function' ? emptyRow(4, 'Belum ada transaksi') : '<tr><td colspan="4">Belum ada data</td></tr>')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <b>Metode Pembayaran (Estimasi)</b>
          <div style="margin-top: 14px; display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
              <span>QRIS BCA</span>
              <b>42%</b>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
              <span>Uang Tunai (Cash)</span>
              <b>38%</b>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
              <span>Transfer Bank</span>
              <b>20%</b>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  changeDate(val) {
    this.selectedDate = val;
    if (window.app) app.renderView();
  }
};