import { CONFIG } from './config.js';

export function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  const value = params.get('to');
  if (!value) return CONFIG.defaultGuestName;

  const normalized = value.replace(/\s+/g, ' ').trim();
  return normalized || CONFIG.defaultGuestName;
}

export function renderGuestName(name) {
  const target = document.getElementById('guestName');
  if (target) target.textContent = name;
}
