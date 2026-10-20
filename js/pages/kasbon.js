// js/pages/kasbon.js

if (!window.Pages) window.Pages = {};

Pages.kasbon = {
  title: "Kasbon",

  render() {
    const listKasbon = (typeof DB !== "undefined" && DB.get) ? (DB.get("kasbon") || []) : [];

    const totalSisaKasbon = listKasbon.reduce((sum, k) => sum + Number(k.sisaKasbon || 0), 0);
    const totalBelumLunas = listKasbon.filter(k => Number(k.sisaKasbon) > 0).length;

    return `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div>
          <h2 style="font-size: 1.25rem; font-weight: 700;">Pencatatan Kasbon</h2>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">
            Kelola daftar kasbon pelanggan atau karyawan & pembayaran pelunasan.
          </p>
        </div>

        <div class="grid-4" style="grid-template-columns: repeat(2, 1fr); max-width: 100%;">
          <div class="card card-stat">
            <small>Kasbon Belum Lunas</small>
            <b style="color: var(--warning);">${typeof rupiah === 'function' ? rupiah(totalSisaKasbon) : totalSisaKasbon}</b>
          </div>
          <div class="card card-stat">
            <small>Jumlah Peminjam</small>
            <b>${totalBelumLunas} Orang</b>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 style="font-size: 1rem; font-weight: 700; margin-bottom: 14px; display: flex; align-items: center; gap: 6px;">
              <i data-lucide="receipt-plus" style="width: 16px; color: var(--warning);"></i>
              Catat Kasbon Baru
            </h3>

            <form onsubmit="Pages.kasbon.handleSubmit(event)" style="display: flex; flex-direction: column; gap: 12px;">
              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Nama Peminjam / Pelanggan</label>
                <input type="text" id="kasbon-nama" placeholder="Contoh: Budi, Pak Ahmad..." required style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Jumlah Kasbon (Rp)</label>
                <input type="number" id="kasbon-jumlah" placeholder="Masukan Angka Tanpa Titik" min="1" required style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Catatan / Keterangan (Opsional)</label>
                <input type="text" id="kasbon-catatan" placeholder="Contoh: Kasbon belanja..." style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; padding: 10px; margin-top: 6px;">
                <i data-lucide="save"></i> Simpan Kasbon
              </button>
            </form>
          </div>

          <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
              <b style="font-size: 1rem;">Daftar Kasbon & Piutang</b>
              <span style="font-size: 0.75rem; color: var(--text-muted);">${listKasbon.length} Catatan</span>
            </div>

            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th style="width: 6%; text-align: center;">No.</th>
                    <th style="width: 22%;">Peminjam</th>
                    <th style="width: 26%;">Catatan</th>
                    <th class="num" style="width: 15%;">Awal</th>
                    <th class="num" style="width: 15%;">Sisa</th>
                    <th style="text-align: center; width: 10%;">Status</th>
                    <th style="text-align: center; width: 6%;">Bayar/Hapus</th>
                  </tr>
                </thead>
                <tbody>
                  ${listKasbon.length ? listKasbon.map((k, index) => {
                    const isLunas = Number(k.sisaKasbon) <= 0;
                    return `
                      <tr>
                        <td style="text-align: center; color: var(--text-muted);">${index + 1}</td>
                        <td><b>${typeof esc === 'function' ? esc(k.namaPelanggan || k.nama) : (k.namaPelanggan || k.nama)}</b></td>
                        <td style="color: var(--text-muted); font-size: 0.78rem; word-break: break-word;">${typeof esc === 'function' ? esc(k.catatan || '-') : (k.catatan || '-')}</td>
                        <td class="num" style="color: var(--text-muted);">${typeof rupiah === 'function' ? rupiah(k.totalKasbon) : k.totalKasbon}</td>
                        <td class="num" style="font-weight: 700; color: ${isLunas ? 'var(--primary-dark)' : 'var(--warning)'};">
                          ${typeof rupiah === 'function' ? rupiah(k.sisaKasbon) : k.sisaKasbon}
                        </td>
                        <td style="text-align: center;">
                          <span style="padding: 2px 6px; border-radius: 12px; font-weight: 700; font-size: 0.7rem; text-transform: uppercase;
                            ${isLunas ? 'background: var(--primary-light); color: var(--primary-dark);' : 'background: var(--warning-light); color: var(--warning);'}">
                            ${isLunas ? 'Lunas' : 'Belum Lunas'}
                          </span>
                        </td>
                        <td style="text-align: center;">
                          <div style="display: flex; gap: 4px; justify-content: center;">
                            ${!isLunas ? `
                              <button class="btn btn-outline small" style="padding: 3px 6px; font-size: 0.72rem;" onclick="Pages.kasbon.handleBayar('${k.id}')">Bayar</button>
                            ` : ''}
                            <button class="btn btn-ghost icon-only" style="color: var(--danger); padding: 4px;" onclick="Pages.kasbon.handleDelete('${k.id}')">
                              <i data-lucide="trash-2" style="width: 14px;"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                  }).join('') : (typeof emptyRow === 'function' ? emptyRow(7, 'Belum ada data kasbon.') : '<tr><td colspan="7" style="text-align:center;">Belum ada data</td></tr>')}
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
    const nama = document.getElementById("kasbon-nama").value;
    const jumlah = Number(document.getElementById("kasbon-jumlah").value);
    const catatan = document.getElementById("kasbon-catatan").value;

    if (!nama || !jumlah) return;

    if (typeof DB !== "undefined") {
      const list = DB.get("kasbon") || [];
      list.unshift({
        id: Date.now().toString(),
        namaPelanggan: nama,
        totalKasbon: jumlah,
        sisaKasbon: jumlah,
        catatan: catatan
      });
      DB.set("kasbon", list);
    }

    if (window.app) app.renderView();
  },

  handleBayar(id) {
    if (typeof DB === "undefined") return;
    let list = DB.get("kasbon") || [];
    const k = list.find(item => item.id === id);
    if (!k) return;

    const bayarStr = prompt(`Masukkan jumlah pembayaran kasbon untuk ${k.namaPelanggan || k.nama}:`, k.sisaKasbon);
    if (!bayarStr || isNaN(bayarStr)) return;

    const bayar = Number(bayarStr);
    if (bayar <= 0 || bayar > k.sisaKasbon) return;

    k.sisaKasbon -= bayar;
    DB.set("kasbon", list);

    const listTrx = DB.get("transaksi") || [];
    listTrx.unshift({
      id: Date.now().toString(),
      tanggal: new Date().toISOString().slice(0, 10),
      tipe: 'masuk',
      kategori: 'Pelunasan Kasbon',
      keterangan: `Pembayaran Kasbon ${k.namaPelanggan || k.nama}`,
      jumlah: bayar
    });
    DB.set("transaksi", listTrx);

    if (window.app) app.renderView();
  },

  handleDelete(id) {
    if (confirm("Apakah Anda yakin ingin menghapus data kasbon ini?")) {
      if (typeof DB !== "undefined") {
        DB.remove("kasbon", id);
      }
      if (window.app) app.renderView();
    }
  }
};