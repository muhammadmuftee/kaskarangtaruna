// js/app.js

const app = {
  currentView: 'dashboard',

  init() {
    const hash = window.location.hash.replace('#', '');
    if (hash && window.Pages && window.Pages[hash]) {
      this.currentView = hash;
    }

    this.renderNav();
    if (typeof Auth !== "undefined" && Auth.checkAuth) {
      Auth.checkAuth();
    }

    window.addEventListener('hashchange', () => {
      const newHash = window.location.hash.replace('#', '');
      if (newHash && window.Pages && window.Pages[newHash]) {
        this.currentView = newHash;
        this.renderNav();
        this.renderView();
      }
    });

    this.renderView();
  },

  renderNav() {
    const navItems = [
      { id: 'dashboard', label: 'Beranda', icon: 'layout-dashboard' },
      { id: 'transaksi', label: 'Kas / Transaksi', icon: 'wallet' },
      { id: 'produk', label: 'Produk & Stok', icon: 'box' },
      { id: 'kasbon', label: 'Kasbon', icon: 'receipt' }
    ];

    const navContainer = document.getElementById('side-nav');
    if (navContainer) {
      navContainer.innerHTML = navItems.map(item => `
        <a href="#${item.id}" 
           class="nav-item ${this.currentView === item.id ? 'active' : ''}" 
           onclick="app.navigate('${item.id}'); app.closeSidebarMobile();">
          <i data-lucide="${item.icon}"></i>
          <span>${item.label}</span>
        </a>
      `).join('');
    }

    const bottomNav = document.getElementById('bottom-nav');
    if (bottomNav) {
      bottomNav.innerHTML = navItems.map(item => `
        <a href="#${item.id}" 
           class="bottom-nav-item ${this.currentView === item.id ? 'active' : ''}"
           onclick="app.navigate('${item.id}');">
          <i data-lucide="${item.icon}" style="width: 20px; height: 20px;"></i>
          <span>${item.label}</span>
        </a>
      `).join('');
    }

    if (window.lucide) lucide.createIcons();
  },

  navigate(pageId) {
    if (!window.Pages || !window.Pages[pageId]) return;
    this.currentView = pageId;
    window.location.hash = pageId;
    this.renderNav();
    this.renderView();
  },

  renderView() {
    const viewContainer = document.getElementById('view');
    if (viewContainer && window.Pages && window.Pages[this.currentView]) {
      viewContainer.innerHTML = window.Pages[this.currentView].render();
      if (window.lucide) lucide.createIcons();
    }
  },

  toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.toggle('mobile-open');
    }
  },

  closeSidebarMobile() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.remove('mobile-open');
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.app = app;
  app.init();
});