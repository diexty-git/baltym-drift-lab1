import { KEY, saveProfile } from './profile.js';
import { pack, unpack, SLOT } from './saves.js';

const endpoint = 'https://ynrowixxynmcccnaraev.supabase.co/functions/v1/garage';
export const available = !!endpoint;
const stateKey = KEY + '-sync';
const read = key => JSON.parse(localStorage.getItem(key) || 'null');
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

async function remote(secret, expected, snapshot) {
  const res = await fetch(endpoint, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({secret,expected,snapshot}), signal:AbortSignal.timeout(15000)
  });
  if (!res.ok) throw Error('HTTP ' + res.status);
  return res.json();
}

export function cloud(profile, request = remote) {
  let state = null, busy = false, timer, status = '';
  try { state = read(stateKey); } catch {}
  const persist = next => { write(stateKey,next); state = next; };
  const id = () => state?.secret ? 'BD-' + state.secret.slice(-6).toUpperCase() : '';
  function render() {
    const out = document.getElementById('cloudStatus');
    if (!out) return;
    const time = state?.time ? new Date(state.time).toLocaleString('ru-RU') : '';
    out.textContent = [id(), time, status].filter(Boolean).join(' · ');
    for (const btn of document.querySelectorAll('[data-action^="cloud-"]')) {
      const key = btn.dataset.action.slice(6);
      btn.disabled = busy || (!state && !['save','recover'].includes(key));
      if (key === 'auto') btn.textContent = 'Автосохранение ' + (state?.auto ? 'вкл.' : 'выкл.');
    }
  }
  let pending = false;
  function schedule() {
    if (busy) { pending = true; return; }
    clearTimeout(timer);
    if (state?.auto && pack(profile) !== state.base)
      timer = setTimeout(() => run('save',true), 2500);
  }
  function start() {
    if (!state?.auto || !profile.enrolled) return;
    if (pack(profile) !== state.base) return schedule();
    return run('check', true);
  }
  async function run(key, background = false) {
    if (busy || !profile.enrolled || (background && !state?.auto)) return;
    busy = true;
    try {
      if (key === 'code') return prompt('Код даёт полный доступ к сохранению. Никому его не передавай.', state.secret);
      if (key === 'auto') {
        persist({...state,auto:!state.auto});
        schedule();
        return;
      }
      const saving = key === 'save';
      if (saving && !state) {
        if (!confirm('Отправить профиль, ник, настройки и прогресс в Supabase и включить автосохранение?')) return;
        persist({secret:crypto.randomUUID().replaceAll('-',''),revision:0,auto:true});
      }
      const secret = key === 'recover' ? prompt('Код восстановления')?.trim().toLowerCase() : state?.secret;
      if (!secret) return;
      if (!/^[a-f0-9]{32}$/.test(secret)) { status = 'Некорректный код'; return; }
      const before = pack(profile);
      status = 'Синхронизация…';
      render();
      const result = await request(secret,key === 'recover' ? 0 : state.revision,saving ? before : null);
      if (result.error === 'limit') { status = 'Слишком много новых гаражей. Повтори позже.'; return; }
      if (result.error === 'missing') { status = 'Копия не найдена'; return; }
      if (result.error === 'conflict') {
        persist({...state,auto:false});
        status = 'Версии разошлись. Скачай локальную копию перед загрузкой облачной.';
        return;
      }
      if (key === 'check' && state.revision === result.revision) {
        status = 'Синхронизировано';
        return;
      }
      const next = unpack(result.snapshot);
      if (read(stateKey)?.revision !== state?.revision || read(stateKey)?.secret !== state?.secret) {
        status = 'Профиль изменён в другой вкладке. Обнови страницу.';
        return;
      }
      if (!saving) {
        const visible = key === 'check'
          ? document.body.dataset.screen === 'home' && !document.querySelector('.window')
          : document.getElementById('cloudStatus');
        if (before !== pack(profile) || !visible ||
          !confirm('Заменить местный прогресс? ' + next.name + ', кредитов ' + next.credits +
            ', сохранено ' + new Date(result.time).toLocaleString('ru-RU'))) {
          status = 'Загрузка отменена'; return;
        }
        // Preserve the previous local profile independently of the manual slot.
        localStorage.setItem(SLOT + '-before-cloud', before);
        if (!saveProfile(next)) throw Error('Storage unavailable');
      }
      try {
        persist({secret, revision:result.revision, time:result.time,
          base:saving ? before : pack(next),auto:key === 'recover' || state.auto});
      } catch (error) {
        if (!saving) saveProfile(profile);
        throw error;
      }
      status = 'Сохранено. Запиши код восстановления.';
      if (!saving) location.reload();
    } catch {
      status = 'Облако недоступно. Локальный прогресс сохранён в игре.';
    } finally {
      busy = false;
      render();
      if (pending) { pending = false; schedule(); }
    }
  }
  return {render,run,schedule,start};
}
