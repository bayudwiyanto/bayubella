import { CONFIG } from './config.js';

const pad = value => String(value).padStart(2, '0');

export function initCountdown() {
  const fields = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
  };
  if (Object.values(fields).some(field => !field)) return;

  const target = new Date(CONFIG.weddingDate).getTime();
  const update = () => {
    const distance = Math.max(0, target - Date.now());
    const values = {
      days: Math.floor(distance / 86400000),
      hours: Math.floor((distance / 3600000) % 24),
      minutes: Math.floor((distance / 60000) % 60),
      seconds: Math.floor((distance / 1000) % 60)
    };
    Object.entries(values).forEach(([key, value]) => {
      fields[key].textContent = pad(value);
    });
  };

  update();
  window.setInterval(update, 1000);
}
