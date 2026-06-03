/* ============================================================
   data.js — LocalStorage データ管理
   index.html から読み込み、admin ページから書き込む
============================================================ */

const KS = {
  KEYS: {
    news:     'ks_news',
    schedule: 'ks_schedule',
    groups:   'ks_groups',
    food:     'ks_food',
  },

  /* ── デフォルトデータ ── */
  defaults: {
    news: [],
    schedule: {
      day1: [],
      day2: [],
    },
    groups: [],
    food: {
      food:  [],
      goods: [],
    },
  },

  get(key) {
    const raw = localStorage.getItem(this.KEYS[key]);
    return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(this.defaults[key]));
  },
  /* adminがキーを一度でも保存したか（空配列含む）を判定 */
  hasKey(key) {
    return localStorage.getItem(this.KEYS[key]) !== null;
  },
  set(key, value) {
    localStorage.setItem(this.KEYS[key], JSON.stringify(value));
  },
  reset(key) {
    localStorage.removeItem(this.KEYS[key]);
  },
};
