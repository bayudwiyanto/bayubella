import './gallery.js';
import { getGuestName, renderGuestName } from './guest.js';
import { initCountdown } from './countdown.js';
import { initInvitation } from './interactions.js';
import { initGuestbook } from './guestbook.js';

const guestName = getGuestName();
renderGuestName(guestName);
initCountdown();
initInvitation(guestName);
initGuestbook(guestName);
