import { CONFIG } from './config.js';

export function initInvitation(guestName) {
  const cover = document.getElementById('cover');
  const main = document.getElementById('main');
  const music = document.getElementById('music');
  const openButton = document.getElementById('openInvitation');
  const musicToggle = document.getElementById('musicToggle');

  document.body.classList.add('invitation-closed');
  document.body.style.overflow = 'hidden';

  openButton?.addEventListener('click', async () => {
    cover?.classList.add('closed');
    main?.classList.remove('hidden');
    document.body.style.overflow = 'auto';
    musicToggle.hidden = false;

    try {
      await music.play();
      musicToggle.setAttribute('aria-label', 'Matikan musik');
      musicToggle.setAttribute('aria-pressed', 'false');
      musicToggle.querySelector('.music-icon').textContent = '♪';
    } catch (error) {
      console.warn('Browser tidak mengizinkan pemutaran musik:', error);
      musicToggle.setAttribute('aria-label', 'Putar musik');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Muting keeps the audio timeline running, so unmuting resumes at the same position.
  musicToggle?.addEventListener('click', () => {
    music.muted = !music.muted;
    const isMuted = music.muted;
    musicToggle.setAttribute('aria-pressed', String(isMuted));
    musicToggle.setAttribute('aria-label', isMuted ? 'Nyalakan musik' : 'Matikan musik');
    musicToggle.querySelector('.music-icon').textContent = isMuted ? '×' : '♪';
  });

  const accountNumber = document.getElementById('accountNumber')?.textContent.trim();
  const copyButton = document.getElementById('copyAccount');
  copyButton?.addEventListener('click', async () => {
    if (!accountNumber) return;
    try {
      await navigator.clipboard.writeText(accountNumber);
      copyButton.textContent = 'Copied';
      window.setTimeout(() => { copyButton.textContent = 'Copy Account Number'; }, 1800);
    } catch {
      window.prompt('Copy nomor rekening:', accountNumber);
    }
  });

  const whatsapp = `https://wa.me/${CONFIG.whatsappNumber}`;
  const rsvpMessage = `Halo Bayu & Bella, saya ${guestName} ingin melakukan RSVP untuk acara pernikahan pada 14 Maret 2027.`;
  const wishMessage = `Halo Bayu & Bella, saya ${guestName} ingin memberikan ucapan untuk kalian. Semoga pernikahan kalian dipenuhi kebahagiaan dan keberkahan.`;
  const rsvpButton = document.getElementById('rsvpButton');
  const wishButton = document.getElementById('wishButton');
  if (rsvpButton) rsvpButton.href = `${whatsapp}?text=${encodeURIComponent(rsvpMessage)}`;
  if (wishButton) wishButton.href = `${whatsapp}?text=${encodeURIComponent(wishMessage)}`;
}
