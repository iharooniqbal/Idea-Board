const IB = window.IB || {};
IB.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    IB.router.init();
  },
  applyTheme() {
    let t = IB.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = IB.storage.getSettings(); s.theme = theme; IB.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    IB.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for IdeaBoard' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    IB.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    IB.utils.toast('Sample data loaded', 'success');
    IB.router.navigate('dashboard');
  }
};
window.IB = IB;
