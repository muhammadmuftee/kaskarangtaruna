// js/pages/produk.js

if (!window.Pages) window.Pages = {};

Pages.produk = {
  title: "Produk & Stok",

  render() {
    const listProduk =
      typeof DB !== "undefined" && DB.get ? DB.get("produk") || [] : [];

    return `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div>
          <h2 style="font-size: 1.25rem; font-weight: 700;">Manajemen Produk & Stok</h2>
          <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 2px;">
            Kelola daftar inventaris barang, harga modal, harga jual, serta kontrol stok toko.
          </p>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3 style="font-size: 1rem; font-weight: 700; margin-bottom: 14px; display: flex; align-items: center; gap: 6px;">
              <i data-lucide="package-plus" style="width: 16px; color: var(--primary);"></i>
              Tambah Produk Baru
            </h3>

            <form onsubmit="Pages.produk.handleSubmit(event)" style="display: flex; flex-direction: column; gap: 12px;">
              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Nama Produk</label>
                <input type="text" id="prod-nama" placeholder="Contoh: Kopi Susu, Teh Manis..." required style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Harga Beli / Modal (Rp)</label>
                <input type="number" id="prod-beli" placeholder="Contoh: 1000..." min="0" required style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Harga Jual (Rp)</label>
                <input type="number" id="prod-jual" placeholder="Jangan Pakai Titik" min="0" required style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <div>
                <label style="font-size: 0.78rem; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 4px;">Stok Awal</label>
                <input type="number" id="prod-stok" placeholder="0" min="0" required style="width: 100%; padding: 8px 10px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); outline: none; font-size: 0.85rem; box-sizing: border-box;">
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%; padding: 10px; margin-top: 6px;">
                <i data-lucide="plus-circle" style="width: 16px;"></i> Simpan Produk
              </button>
            </form>
          </div>

          <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
              <b style="font-size: 1rem;">Daftar Stok Barang</b>
              <span style="font-size: 0.75rem; color: var(--text-muted);">${listProduk.length} Produk</span>
            </div>

            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th style="width: 6%; text-align: center;">No.</th>
                    <th style="width: 26%;">Produk</th>
                    <th class="num" style="width: 15%;">Harga Beli</th>
                    <th class="num" style="width: 15%;">Harga Jual</th>
                    <th class="num" style="width: 15%;">Profit</th>
                    <th style="text-align: center; width: 11%;">Stok</th>
                    <th style="text-align: center; width: 12%;">Jual/Restock</th>
                  </tr>
                </thead>
                <tbody>
                  ${
                    listProduk.length
                      ? listProduk
                          .map((p, index) => {
                            const profit =
                              Number(p.harga || 0) - Number(p.beli || 0);
                            return `
                      <tr>
                        <td style="text-align: center; color: var(--text-muted);">${index + 1}</td>
                        <td><b>${typeof esc === "function" ? esc(p.nama) : p.nama}</b></td>
                        <td class="num" style="color: var(--text-muted); font-size: 0.8rem;">${typeof rupiah === "function" ? rupiah(p.beli || 0) : p.beli}</td>
                        <td class="num" style="font-weight: 600;">${typeof rupiah === "function" ? rupiah(p.harga || 0) : p.harga}</td>
                        <td class="num" style="color: var(--primary-dark); font-weight: 600;">+${typeof rupiah === "function" ? rupiah(profit) : profit}</td>
                        <td style="text-align: center;">
                          <span style="padding: 2px 8px; border-radius: 20px; font-weight: 700; font-size: 0.72rem;
                            ${Number(p.stok) <= 5 ? "background: var(--danger-light); color: var(--danger);" : "background: var(--primary-light); color: var(--primary-dark);"}">
                            ${p.stok || 0} unit
                          </span>
                        </td>
                        <td style="text-align: center;">
                          <div style="display: flex; gap: 4px; justify-content: center;">
                            <button class="btn btn-outline small" style="padding: 3px 6px; font-size: 0.72rem;" onclick="Pages.produk.handleJual('${p.id}')">Jual</button>
                            <button class="btn btn-outline small" style="padding: 3px 6px; font-size: 0.72rem;" onclick="Pages.produk.handleRestock('${p.id}')">Restock</button>
                            <button class="btn btn-ghost icon-only" style="color: var(--danger); padding: 4px;" onclick="Pages.produk.handleDelete('${p.id}')">
                              <i data-lucide="trash-2" style="width: 14px;"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    `;
                          })
                          .join("")
                      : typeof emptyRow === "function"
                        ? emptyRow(7, "Belum ada data produk tersimpan.")
                        : '<tr><td colspan="7" style="text-align:center;">Belum ada data</td></tr>'
                  }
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
    const nama = document.getElementById("prod-nama").value;
    const beli = Number(document.getElementById("prod-beli").value);
    const harga = Number(document.getElementById("prod-jual").value);
    const stok = Number(document.getElementById("prod-stok").value);

    if (!nama) return;

    if (typeof DB !== "undefined") {
      const list = DB.get("produk") || [];
      list.unshift({ id: Date.now().toString(), nama, beli, harga, stok });
      DB.set("produk", list);
    }
    if (window.app) app.renderView();
  },

  handleJual(id) {
    if (typeof DB === "undefined") return;
    let list = DB.get("produk") || [];
    const p = list.find((item) => item.id === id);
    if (!p) return;

    if (Number(p.stok) <= 0) {
      alert("Stok produk ini sudah habis!");
      return;
    }

    const qtyStr = prompt(
      `Masukkan jumlah terjual untuk ${p.nama} (Stok tersedia: ${p.stok}):`,
      "1",
    );
    if (!qtyStr || isNaN(qtyStr)) return;

    const qtyJual = Number(qtyStr);
    if (qtyJual <= 0) return;

    if (qtyJual > Number(p.stok)) {
      alert(`Jumlah terjual melebihi stok yang tersedia (${p.stok} unit)!`);
      return;
    }

    // Kurangi stok produk
    p.stok -= qtyJual;
    DB.set("produk", list);

    // Otomatis catat ke riwayat transaksi masuk (pendapatan penjualan)
    const totalPenjualan = Number(p.harga || 0) * qtyJual;
    if (totalPenjualan > 0) {
      const listTrx = DB.get("transaksi") || [];
      listTrx.unshift({
        id: Date.now().toString(),
        tanggal: new Date().toISOString().slice(0, 10),
        tipe: "masuk",
        kategori: "Penjualan Produk",
        keterangan: `Penjualan ${qtyJual}x ${p.nama}`,
        jumlah: totalPenjualan,
      });
      DB.set("transaksi", listTrx);
    }

    if (window.app) app.renderView();
  },

  handleRestock(id) {
    if (typeof DB === "undefined") return;
    let list = DB.get("produk") || [];
    const p = list.find((item) => item.id === id);
    if (!p) return;

    const qty = prompt(`Masukkan jumlah restock untuk ${p.nama}:`, "10");
    if (!qty || isNaN(qty)) return;

    const addQty = Number(qty);
    if (addQty <= 0) return;

    p.stok += addQty;
    DB.set("produk", list);

    const modalTotal = Number(p.beli || 0) * addQty;
    if (modalTotal > 0) {
      const listTrx = DB.get("transaksi") || [];
      listTrx.unshift({
        id: Date.now().toString(),
        tanggal: new Date().toISOString().slice(0, 10),
        tipe: "keluar",
        kategori: "Restock Produk",
        keterangan: `Restock ${addQty}x ${p.nama}`,
        jumlah: modalTotal,
      });
      DB.set("transaksi", listTrx);
    }

    if (window.app) app.renderView();
  },

  handleDelete(id) {
    if (confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
      if (typeof DB !== "undefined") {
        DB.remove("produk", id);
      }
      if (window.app) app.renderView();
    }
  },
};
