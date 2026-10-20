// js/utils.js

// 1. Format Mata Uang Rupiah
function rupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number || 0);
}

// 2. Escape HTML untuk Keamanan Data (XSS Prevention)
function esc(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// 3. Helper Baris Tabel Kosong
function emptyRow(colspan, message = "Belum ada data.") {
  return `
    <tr>
      <td colspan="${colspan}" style="text-align: center; padding: 20px; color: var(--text-muted);">
        ${esc(message)}
      </td>
    </tr>
  `;
}

// 4. Inisialisasi Objek Global Pages Controller
window.Pages = window.Pages || {};