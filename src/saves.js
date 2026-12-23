import { KEY, readProfile, saveProfile } from './profile.js';
import { CARS } from './specs.js';

export const SLOT = KEY + '-manual';
export const pack = profile => JSON.stringify({format:'baltym-save', version:1, profile});

export function unpack(text) {
  if (!text || text.length > 512000) throw Error('Invalid size');
  const {format, version, profile: p} = JSON.parse(text);
  if (format !== 'baltym-save' || version !== 1 || !p ||
      typeof p.name !== 'string' || !Number.isInteger(p.credits) || p.credits < 0 ||
      p.credits > 999999999 || !Number.isInteger(p.model) || !CARS[p.model] ||
      !Array.isArray(p.garage) || p.garage.length !== CARS.length ||
      !p.garage.every((c,i) => c?.model === i) || !Array.isArray(p.owned) ||
      !p.settings || !Array.isArray(p.engineStages) ||
      !p.garage.every((c,i) => Array.isArray(p.engineStages[i]) &&
        p.engineStages[i].length === 3 && p.engineStages[i].every(v => Number.isInteger(v) && v >= 0 && v <= 3)))
    throw Error('Invalid profile');
  const normalized = readProfile({ getItem: () => JSON.stringify(p) });
  if (normalized.credits !== p.credits || normalized.enrolled !== true) throw Error('Invalid save');
  return normalized;
}

export function manageSaves(id, p, notify) {
  try {
    if (id === 'slot-save') {
      if (localStorage.getItem(SLOT) && !confirm('Заменить ручную копию?')) return;
      localStorage.setItem(SLOT, pack(p));
      notify('Копия сохранена');
    } else if (id === 'file-save') {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([pack(p)], {type:'application/json'}));
      link.download = 'baltym-' + Date.now() + '.json';
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    } else if (id === 'slot-load') {
      const text = localStorage.getItem(SLOT);
      if (!text) return notify('Ручной копии пока нет');
      restore(text, notify);
    } else if (id === 'file-load') document.getElementById('saveFile').click();
  } catch {
    notify('Не удалось открыть хранилище или файл');
  }
}

export function restore(text, notify) {
  try {
    const next = unpack(text);
    if (!confirm('Заменить текущий прогресс и настройки? Пилот ' + next.name +
      ', кредитов ' + next.credits + '. Игра перезапустится.')) return;
    if (!saveProfile(next)) return notify('Не удалось записать профиль');
    location.reload();
  } catch {
    notify('Сохранение повреждено или несовместимо');
  }
}
