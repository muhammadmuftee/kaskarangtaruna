
// js/storage.js

// Deteksi apakah aplikasi sedang dibuka dalam mode demo
window.DEMO_MODE =
  new URLSearchParams(window.location.search).get("demo") === "1";

// DATA ASLI / MODE NORMAL
const DEFAULT_DATA = {
  transaksi: [
    { id: '1', tanggal: '2026-10-18', tipe: 'masuk', kategori: 'Penjualan', keterangan: '76 Apel x2', jumlah: 10000 },
    { id: '2', tanggal: '2026-10-18', tipe: 'masuk', kategori: 'Penjualan', keterangan: 'ibom beli neslite', jumlah: 800000 },
    { id: '3', tanggal: '2023-08-18', tipe: 'masuk', kategori: 'Penjualan', keterangan: 'kopi', jumlah: 4000 }
  ],
  produk: [
    { id: 'p1', nama: '76 Apel', beli: 3000, harga: 5000, stok: 45 },
    { id: 'p2', nama: 'Neslite', beli: 15000, harga: 20000, stok: 12 },
    { id: 'p3', nama: 'Kopi', beli: 2000, harga: 4000, stok: 30 }
  ],
  kasbon: [
    { id: 'k1', namaPelanggan: 'Budi', totalKasbon: 400000, sisaKasbon: 400000, catatan: 'Kasbon kebutuhan warung' }
  ]
};

// DATA KHUSUS DEMO (BUKAN DATA ASLI)
const DEMO_DEFAULT_DATA = {
  transaksi: [
    {
      id: 'd1',
      tanggal: '2026-12-20',
      tipe: 'masuk',
      kategori: 'Penjualan',
      keterangan: 'Penjualan minuman',
      jumlah: 150000
    },
    {
      id: 'd2',
      tanggal: '2026-12-20',
      tipe: 'masuk',
      kategori: 'Penjualan',
      keterangan: 'Penjualan makanan ringan',
      jumlah: 100000
    },
    {
      id: 'd3',
      tanggal: '2026-12-20',
      tipe: 'keluar',
      kategori: 'Operasional',
      keterangan: 'Pembelian stok barang',
      jumlah: 50000
    }
  ],

  produk: [
    { id: 'dp1', nama: 'Air Mineral', beli: 2000, harga: 3000, stok: 50 },
    { id: 'dp2', nama: 'Kopi Sachet', beli: 1500, harga: 2500, stok: 40 },
    { id: 'dp3', nama: 'Mie Instan', beli: 2500, harga: 3500, stok: 35 },
    { id: 'dp4', nama: 'Teh Botol', beli: 3000, harga: 5000, stok: 25 }
  ],

  kasbon: [
    {
      id: 'dk1',
      namaPelanggan: 'Pelanggan Demo',
      totalKasbon: 50000,
      sisaKasbon: 30000,
      catatan: 'Contoh kasbon simulasi'
    }
  ]
};

// DATABASE LOCAL STORAGE
const DB = {

  // Pisahkan nama penyimpanan
  key(key) {
    const prefix = window.DEMO_MODE ? 'kas_demo_' : 'kas_app_';
    return prefix + key;
  },

  get(key) {
    try {
      const defaults = window.DEMO_MODE
        ? DEMO_DEFAULT_DATA
        : DEFAULT_DATA;

      const data = localStorage.getItem(this.key(key));

      if (!data) {
        if (defaults[key]) {
          this.set(key, defaults[key]);
          return defaults[key];
        }

        return [];
      }

      return JSON.parse(data);

    } catch (e) {
      console.error('Error membaca LocalStorage:', e);

      const defaults = window.DEMO_MODE
        ? DEMO_DEFAULT_DATA
        : DEFAULT_DATA;

      return defaults[key] || [];
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(
        this.key(key),
        JSON.stringify(value)
      );

    } catch (e) {
      console.error('Error menyimpan LocalStorage:', e);
    }
  },

  add(key, item) {
    const list = this.get(key);

    item.id = Date.now().toString();

    list.unshift(item);

    this.set(key, list);

    return item;
  },

  remove(key, id) {
    let list = this.get(key);

    list = list.filter(item => item.id !== id);

    this.set(key, list);
  },

  // RESET KHUSUS DATA DEMO
  resetDemo() {
    if (!window.DEMO_MODE) return;

    if (!confirm('Reset seluruh data demo ke kondisi awal?')) {
      return;
    }

    ['transaksi', 'produk', 'kasbon'].forEach(key => {
      localStorage.removeItem('kas_demo_' + key);
    });

    location.reload();
  }

};

window.DB = DB;
