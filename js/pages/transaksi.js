// js/pages/transaksi.js

if (!window.Pages) window.Pages = {};

Pages.transaksi = {
  title: "Kas / Transaksi",
  filterType: "semua",

  render() {
    const today = new Date().toISOString().slice(0, 10);
    const listTrx = (typeof DB !== "undefined" && DB.get) ? (DB.get("transaksi") || []) : [];

    const totalMasuk = listTrx
      .filter(t => t.tipe === "masuk")
      .reduce((sum, t) => sum + Number(t.jumlah || 0), 0);

    const totalKeluar = listTrx
      .filter(t => t.tipe === "keluar")
      .reduce((sum, t) => sum + Number(t.jumlah || 0), 0);

    const saldo = totalMasuk - totalKeluar;

    let filteredList = listTrx;
    if (this.filterType !== "semua") {
      filteredList = listTrx.filter(t => t.tipe === this.filterType);
    }

    // Hitung jumlah item pada filter aktif
    const countActive = filteredList.length;

    return `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div>
          <h2 style="font-size: 1.25rem; font-weight: 700;">Kelola Kas & Transaksi</h2>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">
            Catat penerimaan kas masuk dan pengeluaran operasional toko.
          </p>
        </div>

        <div class="grid-4">
          <div class="card card-stat">
            <small>Total Kas Masuk</small>
            <b class="in">${typeof rupiah === 'function' ? rupiah(totalMasuk) : totalMasuk}</b>
          </div>
          <div class="card card-stat">
            <small>Total Kas Keluar</small>
            <b class="out">${typeof rupiah === 'function' ? rupiah(totalKeluar) : totalKeluar}</b>
          </div>
          <div class="card card-stat">
            <small>Saldo Kas Saat Ini</small>
            <b style="color: var(--primary-dark);">${typeof rupiah === 'function' ? rupiah(saldo) : saldo}</b>
          </div>
          <div class="card card-stat">
            <small>Total Catatan</small>
            <b>${listTrx.length} Item</b>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 style="font-size: 1rem; font-weight: 700; margin-bottom: 14px; display: flex; align-items: center; gap: 6px;">
              <i data-lucide="plus-circle" style="width: 16px; color: var(--primary);"></i>
              Tambah Transaksi
            </h3>

            <form onsubmit="Pages.transaksi.handleSubmit(event)" style="display: flex; flex-direction: column; gap: 12px;">
              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Tipe Transaksi</label>
                <select id="trx-tipe" style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; background: var(--bg-card);">
                  <option value="masuk">Uang Masuk (+)</option>
                  <option value="keluar">Uang Keluar (-)</option>
                </select>
              </div>

              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Tanggal</label>
                <input type="date" id="trx-tanggal" value="${today}" required style="width: 100%; box-sizing: border-box;">
              </div>

              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Kategori</label>
                <input type="text" id="trx-kategori" placeholder="misal: Penjualan, Gaji, Listrik..." required style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Keterangan (Opsional)</label>
                <input type="text" id="trx-keterangan" placeholder="Catatan rinci..." style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Jumlah (Rp)</label>
                <input type="number" id="trx-jumlah" placeholder="0" min="1" required style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; padding: 10px; margin-top: 6px;">
                <i data-lucide="save"></i> Simpan Transaksi
              </button>
            </form>
          </div>

          <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; flex-wrap: wrap; gap: 8px;">
              <b style="font-size: 1rem;">Riwayat Transaksi</b>
              <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap;">
                <button class="btn ${this.filterType === 'semua' ? 'btn-primary' : 'btn-outline'} small" onclick="Pages.transaksi.setFilter('semua')">Semua</button>
                <button class="btn ${this.filterType === 'masuk' ? 'btn-primary' : 'btn-outline'} small" onclick="Pages.transaksi.setFilter('masuk')">Masuk</button>
                <button class="btn ${this.filterType === 'keluar' ? 'btn-primary' : 'btn-outline'} small" onclick="Pages.transaksi.setFilter('keluar')">Keluar</button>
                ${countActive > 0 ? `
                  <button class="btn small" onclick="Pages.transaksi.handleDeleteFiltered()" style="background-color: var(--danger-light); color: var(--danger); border: 1px solid var(--danger); gap: 4px;">
                    <i data-lucide="trash-2" style="width: 12px; height: 12px;"></i> Hapus ${this.filterType === 'semua' ? 'Semua' : (this.filterType === 'masuk' ? 'Kas Masuk' : 'Kas Keluar')}
                  </button>
                ` : ''}
              </div>
            </div>

            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th style="width: 5%; text-align: center;">No.</th>
                    <th style="width: 18%;">Tanggal</th>
                    <th style="width: 12%;">Tipe</th>
                    <th style="width: 25%;">Kategori</th>
                    <th style="width: 25%;">Keterangan</th>
                    <th class="num" style="width: 10%;">Jumlah</th>
                    <th style="text-align: center; width: 5%;">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  ${filteredList.length ? filteredList.map((t, index) => `
                    <tr>
                      <td style="text-align: center; color: var(--text-muted);">${index + 1}</td>
                      <td style="white-space: nowrap;">${t.tanggal}</td>
                      <td>
                        <span style="font-size: 0.7rem; padding: 2px 6px; border-radius: 12px; font-weight: 700; text-transform: uppercase;
                          ${t.tipe === 'masuk' ? 'background: var(--primary-light); color: var(--primary-dark);' : 'background: var(--danger-light); color: var(--danger);'}">
                          ${t.tipe}
                        </span>
                      </td>
                      <td><b>${typeof esc === 'function' ? esc(t.kategori) : t.kategori}</b></td>
                      <td style="color: var(--text-muted); word-break: break-word;">${typeof esc === 'function' ? esc(t.keterangan || '-') : (t.keterangan || '-')}</td>
                      <td class="num ${t.tipe === 'masuk' ? 'in' : 'out'}" style="white-space: nowrap;">
                        ${t.tipe === 'masuk' ? '+' : '-'}${typeof rupiah === 'function' ? rupiah(t.jumlah) : t.jumlah}
                      </td>
                      <td style="text-align: center;">
                        <button class="btn btn-ghost icon-only" title="Hapus Transaksi" onclick="Pages.transaksi.handleDelete('${t.id}')" style="color: var(--danger); padding: 4px;">
                          <i data-lucide="trash-2" style="width: 14px;"></i>
                        </button>
                      </td>
                    </tr>
                  `).join('') : (typeof emptyRow === 'function' ? emptyRow(7, 'Belum ada transaksi recorded.') : '<tr><td colspan="7" style="text-align:center;">Belum ada data</td></tr>')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  handleSubmit(e) {
    e.preventDefault();
    const tipe = document.getElementById("trx-tipe").value;
    const tanggal = document.getElementById("trx-tanggal").value;
    const kategori = document.getElementById("trx-kategori").value;
    const keterangan = document.getElementById("trx-keterangan").value;
    const jumlah = Number(document.getElementById("trx-jumlah").value);

    if (!tanggal || !kategori || !jumlah) return;

    if (typeof DB !== "undefined" && DB.add) {
      DB.add("transaksi", { tanggal, tipe, kategori, keterangan, jumlah });
    }
    if (window.app) app.renderView();
  },

  handleDelete(id) {
    if (confirm("Apakah Anda yakin ingin menghapus catatan transaksi ini?")) {
      if (typeof DB !== "undefined" && DB.remove) {
        DB.remove("transaksi", id);
      }
      if (window.app) app.renderView();
    }
  },

  handleDeleteFiltered() {
    const allTrx = (typeof DB !== "undefined" && DB.get) ? (DB.get("transaksi") || []) : [];
    
    let confirmMsg = "";
    let newList = [];

    if (this.filterType === "semua") {
      confirmMsg = "Apakah Anda yakin ingin MENGHAPUS SEMUA riwayat transaksi?";
      newList = [];
    } else if (this.filterType === "masuk") {
      confirmMsg = "Apakah Anda yakin ingin menghapus SEMUA riwayat UANG MASUK? (Data Uang Keluar akan tetap aman)";
      // Hanya simpan yang tipenya BUKAN 'masuk' (artinya 'keluar' tetap aman)
      newList = allTrx.filter(t => t.tipe !== "masuk");
    } else if (this.filterType === "keluar") {
      confirmMsg = "Apakah Anda yakin ingin menghapus SEMUA riwayat UANG KELUAR? (Data Uang Masuk akan tetap aman)";
      // Hanya simpan yang tipenya BUKAN 'keluar' (artinya 'masuk' tetap aman)
      newList = allTrx.filter(t => t.tipe !== "keluar");
    }

    if (confirm(confirmMsg)) {
      if (typeof DB !== "undefined" && DB.set) {
        DB.set("transaksi", newList);
      }
      if (window.app) app.renderView();
    }
  },

  setFilter(type) {
    this.filterType = type;
    if (window.app) app.renderView();
  }
};