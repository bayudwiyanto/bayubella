
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = "https://wzydlhnqzbkcfkqwlkys.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_mx0XNyBJ3r7KD7MK3GNQFA_8bqacEK_';

const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

export function initGuestbook(guestName) {
  const form = document.getElementById('wishForm');
  const nameInput = document.getElementById('wishName');
  const attendanceInput = document.getElementById('wishAttendance');
  const messageInput = document.getElementById('wishMessage');
  const submitButton = document.getElementById('wishSubmit');
  const status = document.getElementById('wishStatus');
  const list = document.getElementById('wishList');
  const count = document.getElementById('wishCount');

  if (
    !form || !nameInput || !attendanceInput || !messageInput ||
    !submitButton || !status || !list || !count
  ) return;

  if (guestName && guestName !== 'Tamu Undangan') {
    nameInput.value = guestName;
  }

  // Pagination styling
  if (!document.getElementById('wishPaginationStyles')) {
    const style = document.createElement('style');
    style.id = 'wishPaginationStyles';

    style.textContent = `
      .wish-pagination {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 24px;
      }

      .wish-page-btn {
        border: 1px solid #dce1dc;
        background: transparent;
        color: #3c5042;
        padding: 10px 14px;
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }

      .wish-page-btn:disabled {
        opacity: 0.35;
        cursor: not-allowed;
      }

      .wish-page-info {
        color: #7c857e;
        font-size: 12px;
        white-space: nowrap;
      }

      .wish-attendance {
        display: inline-block;
        margin: 8px 0 4px;
        color: #3c5042;
        font-size: 11px;
        letter-spacing: 0.04em;
      }
    `;

    document.head.append(style);
  }

  // Pagination configuration
  const PAGE_SIZE = 5;
  let currentPage = 1;
  let totalWishes = 0;

  // Generate pagination container
  let pagination = document.getElementById('wishPagination');

  if (!pagination) {
    pagination = document.createElement('nav');
    pagination.id = 'wishPagination';
    pagination.className = 'wish-pagination';
    pagination.setAttribute(
      'aria-label',
      'Navigasi halaman ucapan'
    );

    list.insertAdjacentElement('afterend', pagination);
  }

  // Empty/loading message
  const showListMessage = (message) => {
    list.replaceChildren();

    const p = document.createElement('p');
    p.className = 'wish-empty';
    p.textContent = message;

    list.append(p);
  };

  // Render pagination buttons
  function renderPagination() {
    pagination.replaceChildren();

    const totalPages = Math.ceil(totalWishes / PAGE_SIZE);

    if (totalPages <= 1) return;

    const previous = document.createElement('button');
    previous.type = 'button';
    previous.className = 'wish-page-btn';
    previous.textContent = '← Sebelumnya';
    previous.disabled = currentPage === 1;

    previous.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        loadWishes();
      }
    });

    const pageInfo = document.createElement('span');
    pageInfo.className = 'wish-page-info';
    pageInfo.textContent =
      `Halaman ${currentPage} dari ${totalPages}`;
    pageInfo.setAttribute('aria-live', 'polite');

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'wish-page-btn';
    next.textContent = 'Berikutnya →';
    next.disabled = currentPage >= totalPages;

    next.addEventListener('click', () => {
      if (currentPage < totalPages) {
        currentPage++;
        loadWishes();
      }
    });

    pagination.append(previous, pageInfo, next);
  }

  // Load wishes from Supabase
  async function loadWishes() {
    showListMessage('Memuat ucapan...');
    count.textContent = '...';
    pagination.replaceChildren();

    try {
      const from = (currentPage - 1) * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;

      const {
        data,
        error,
        count: total
      } = await supabase
        .from('wedding_wishes')
        .select(
          'id, name, attendance, message, created_at',
          { count: 'exact' }
        )
        .order('created_at', { ascending: false })
        .range(from, to);

      if (error) throw error;

      totalWishes = total || 0;

      const totalPages = Math.ceil(totalWishes / PAGE_SIZE);

      if (totalPages > 0 && currentPage > totalPages) {
        currentPage = totalPages;
        await loadWishes();
        return;
      }

      renderWishes(data || []);
      renderPagination();

    } catch (error) {
      console.error('Supabase guestbook load error:', error);

      count.textContent = 'Belum tersedia';
      pagination.replaceChildren();

      showListMessage(
        'Ucapan belum dapat dimuat. Periksa koneksi dan konfigurasi database.'
      );
    }
  }

  // Display wishes
  function renderWishes(wishes) {
    list.replaceChildren();

    count.textContent = `${totalWishes} ucapan`;

    if (!wishes.length) {
      showListMessage(
        'Belum ada ucapan. Jadilah yang pertama mengirim doa!'
      );
      return;
    }

    wishes.forEach((wish) => {
      const card = document.createElement('article');
      card.className = 'wish-card';

      const author = document.createElement('h4');
      author.textContent = wish.name;

      const message = document.createElement('p');
      message.textContent = wish.message;

      card.append(author);

      // Older entries may have no attendance value
      if (wish.attendance) {
        const attendance = document.createElement('span');
        attendance.className = 'wish-attendance';

        attendance.textContent =
          wish.attendance === 'Hadir'
            ? '✓ Akan hadir'
            : 'Tidak dapat hadir';

        card.append(attendance);
      }

      card.append(message);

      const date = document.createElement('time');
      date.className = 'wish-date';

      const timestamp = new Date(wish.created_at);

      if (!Number.isNaN(timestamp.getTime())) {
        date.dateTime = timestamp.toISOString();

        date.textContent = new Intl.DateTimeFormat('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          timeZone: 'Asia/Makassar'
        }).format(timestamp);
      }

      card.append(date);
      list.append(card);
    });
  }

  // Submit new wish and attendance
  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const attendance = attendanceInput.value;
    const message = messageInput.value.trim();

    if (name.length < 2 || message.length < 2) {
      status.textContent =
        'Nama dan ucapan minimal 2 karakter.';
      return;
    }

    if (
      !['Hadir', 'Tidak dapat hadir'].includes(attendance)
    ) {
      status.textContent =
        'Silakan pilih konfirmasi kehadiran.';
      attendanceInput.focus();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Mengirim...';
    status.textContent = '';

    try {
      const { error } = await supabase
        .from('wedding_wishes')
        .insert({
          name,
          attendance,
          message
        });

      if (error) throw error;

      messageInput.value = '';
      attendanceInput.value = '';
      currentPage = 1;

      status.textContent =
        'Terima kasih! Konfirmasi kehadiran dan ucapan kamu berhasil dikirim.';

      await loadWishes();

    } catch (error) {
      console.error('Supabase guestbook submit error:', error);

      status.textContent =
        'Ucapan belum terkirim. Coba lagi sebentar, atau hubungi penyelenggara.';

    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML =
        'Kirim ucapan <span aria-hidden="true">↗</span>';
    }
  });

  // Initial load
  loadWishes();
}
