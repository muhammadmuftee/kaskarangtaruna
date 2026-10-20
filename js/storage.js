// js/storage.js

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

const DB = {
  get(key) {
    try {
      const data = localStorage.getItem('kas_app_' + key);
      if (!data) {
        if (DEFAULT_DATA[key]) {
          this.set(key, DEFAULT_DATA[key]);
          return DEFAULT_DATA[key];
        }
        return [];
      }
      return JSON.parse(data);
    } catch (e) {
      console.error('Error membaca LocalStorage:', e);
      return DEFAULT_DATA[key] || [];
    }
  },

  set(key, value) {
    try {
      localStorage.setItem('kas_app_' + key, JSON.stringify(value));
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
  }
};