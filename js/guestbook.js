import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = "https://wzydlhnqzbkcfkqwlkys.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_mx0XNyBJ3r7KD7MK3GNQFA_8bqacEK_';
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
const SUPABASE_KEY = "sb_publishable_mx0XNyBJ3r7KD7MK3GNQFA_8bqacEK_";


export function initGuestbook(guestName) {
  const form = document.getElementById('wishForm');
  const nameInput = document.getElementById('wishName');
  const messageInput = document.getElementById('wishMessage');
  const submitButton = document.getElementById('wishSubmit');
  const status = document.getElementById('wishStatus');
  const list = document.getElementById('wishList');
  const count = document.getElementById('wishCount');
  if (!form || !nameInput || !messageInput || !submitButton || !status || !list || !count) return;

  if (guestName && guestName !== 'Tamu Undangan') nameInput.value = guestName;

  const showListMessage = (message) => {
    list.replaceChildren();
    const p = document.createElement('p');
    p.className = 'wish-empty';
    p.textContent = message;
    list.append(p);
  };

  async function loadWishes() {
    showListMessage('Memuat ucapan...');
    count.textContent = '...';
    try {
      const { data, error } = await supabase
        .from('wedding_wishes')
        .select('id, name, message, created_at')
        .order('created_at', { ascending: false })
        .limit(100);
      if (error) throw error;
      renderWishes(data || []);
    } catch (error) {
      console.error('Supabase guestbook load error:', error);
      count.textContent = 'Belum tersedia';
      showListMessage('Ucapan belum dapat dimuat. Periksa koneksi dan konfigurasi database.');
    }
  }

  function renderWishes(wishes) {
    list.replaceChildren();
    count.textContent = `${wishes.length} ucapan`;
    if (!wishes.length) {
      showListMessage('Belum ada ucapan. Jadilah yang pertama mengirim doa!');
      return;
    }
    wishes.forEach((wish) => {
      const card = document.createElement('article');
      card.className = 'wish-card';
      const author = document.createElement('h4');
      author.textContent = wish.name;
      const message = document.createElement('p');
      message.textContent = wish.message;
      const date = document.createElement('time');
      date.className = 'wish-date';
      const timestamp = new Date(wish.created_at);
      if (!Number.isNaN(timestamp.getTime())) {
        date.dateTime = timestamp.toISOString();
        date.textContent = new Intl.DateTimeFormat('id-ID', {
          day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Makassar'
        }).format(timestamp);
      }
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
    try {
      const { error } = await supabase.from('wedding_wishes').insert({ name, message });
      if (error) throw error;
      messageInput.value = '';
      status.textContent = 'Terima kasih! Ucapan kamu berhasil dikirim.';
      await loadWishes();
    } catch (error) {
      console.error('Supabase guestbook submit error:', error);
      status.textContent = 'Ucapan belum terkirim. Coba lagi sebentar, atau hubungi penyelenggara.';
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Kirim ucapan <span aria-hidden="true">↗</span>';
    }
  });

  loadWishes();
}
