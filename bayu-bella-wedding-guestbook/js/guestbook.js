import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://wzydlhnqzbkcfkqwlkyks.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_mx0XNyBJ3r7KD7MK3GNQFA_8bqacEK_';

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

export function initGuestbook(guestName) {
  const toggle = document.getElementById('wishButton');
  const panel = document.getElementById('guestbook');
  const form = document.getElementById('wishForm');
  const nameInput = document.getElementById('wishName');
  const messageInput = document.getElementById('wishMessage');
  const submitButton = document.getElementById('wishSubmit');
  const status = document.getElementById('wishStatus');
  const list = document.getElementById('wishList');
  const count = document.getElementById('wishCount');

  if (!toggle || !panel || !form || !list) return;

  if (guestName && guestName !== 'Tamu Undangan') {
    nameInput.value = guestName;
  }

  let loaded = false;

  toggle.addEventListener('click', async () => {
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    toggle.setAttribute('aria-expanded', String(willOpen));
    toggle.textContent = willOpen ? 'Tutup guestbook ↑' : 'Leave a wish ↓';

    if (willOpen && !loaded) {
      await loadWishes();
      loaded = true;
    }

    if (willOpen) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  async function loadWishes() {
    list.replaceChildren();
    const loading = document.createElement('p');
    loading.className = 'wish-empty';
    loading.textContent = 'Memuat ucapan...';
    list.append(loading);

    const { data, error } = await supabase
      .from('wedding_wishes')
      .select('id, name, message, created_at')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      list.replaceChildren();
      const errorText = document.createElement('p');
      errorText.className = 'wish-empty';
      errorText.textContent = 'Ucapan belum dapat dimuat. Coba beberapa saat lagi.';
      list.append(errorText);
      console.error('Guestbook load error:', error);
      return;
    }

    renderWishes(data || []);
  }

  function renderWishes(wishes) {
    list.replaceChildren();
    count.textContent = `${wishes.length} ucapan`;

    if (!wishes.length) {
      const empty = document.createElement('p');
      empty.className = 'wish-empty';
      empty.textContent = 'Belum ada ucapan. Jadilah yang pertama mengirim doa!';
      list.append(empty);
      return;
    }

    wishes.forEach((wish) => {
      const card = document.createElement('article');
      card.className = 'wish-card';

      const author = document.createElement('h5');
      author.textContent = wish.name;

      const message = document.createElement('p');
      message.textContent = wish.message;

      const date = document.createElement('time');
      date.className = 'wish-date';
      const timestamp = new Date(wish.created_at);
      date.dateTime = timestamp.toISOString();
      date.textContent = new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(timestamp);

      card.append(author, message, date);
      list.append(card);
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (name.length < 2 || message.length < 2) {
      status.textContent = 'Nama dan ucapan minimal 2 karakter.';
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Mengirim...';
    status.textContent = '';

    const { error } = await supabase
      .from('wedding_wishes')
      .insert([{ name, message }]);

    submitButton.disabled = false;
    submitButton.innerHTML = 'Kirim ucapan <span>↗</span>';

    if (error) {
      status.textContent = 'Ucapan gagal dikirim. Silakan coba lagi.';
      console.error('Guestbook submit error:', error);
      return;
    }

    messageInput.value = '';
    status.textContent = 'Terima kasih! Ucapan kamu berhasil dikirim.';
    loaded = true;
    await loadWishes();
  });
}
