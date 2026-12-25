document.addEventListener('DOMContentLoaded', () => {
  IB.router.register('dashboard', el => IB.modules.dashboard.render(el));
  IB.router.register('items', el => IB.modules.items.render(el));
  IB.router.register('logs', el => IB.modules.logs.render(el));
  IB.router.register('settings', el => IB.modules.settings.render(el));
  IB.app.init();
});
