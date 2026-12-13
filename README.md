# Bayu & Bella — Wedding Invitation

Mobile-first static wedding invitation. The same layout is used on mobile and desktop; desktop displays a centered 480px canvas.

## Project structure

```text
bayu-bella-wedding/
├── index.html
├── css/style.css
├── js/
│   ├── config.js
│   ├── main.js
│   ├── guest.js
│   ├── countdown.js
│   └── interactions.js
└── assets/
    ├── images/
    │   ├── cover.jpg
    │   ├── banner.jpg
    │   ├── groom.jpg
    │   ├── bride.jpg
    │   ├── rsvp.jpg
    │   └── G1.jpg ... G16.jpg
    └── music/Blissful.mp3
```

## Add your media assets

The uploaded source files did not include the image or music files. Copy your existing media into the paths above. Keep the names and capitalization exactly as referenced in `index.html` and `css/style.css` (for example `G1.jpg` and `Blissful.mp3`). The directory placeholders are included in this package.

## Guest-specific links

Append `?to=` to the invitation URL. URL-encode spaces and special characters:

- `https://your-site.example/?to=Bapak%20Andi`
- `https://your-site.example/?to=Keluarga%20Budi`
- `https://your-site.example/?to=Rizky%20%26%20Pasangan`

If the parameter is missing or empty, the greeting uses **Tamu Undangan**. The same guest name is used in RSVP and wish WhatsApp messages.

## Music behavior

Music starts only after the visitor taps **Buka Undangan**. The floating control uses the audio element's `muted` property, not pause/play, so the track position continues while muted.

## Configuration to review

- WhatsApp number is retained from the uploaded JavaScript: `6281234567890` in `js/config.js`.
- Bank account details are read directly from the visible Mandiri account block in `index.html` to avoid the conflicting BCA details found in the original JavaScript.
- Countdown uses 14 March 2027 at 00:00 WITA. Event time copy in the HTML has been preserved as supplied; verify the akad/reception times before publishing.

## GitHub Pages

Upload the contents of this folder to the repository root and enable GitHub Pages from the intended branch/folder. Use relative asset paths as provided. Test a guest URL after deployment.


## Guestbook (Supabase)

The RSVP button still opens WhatsApp. The **Leave a wish** control now opens a shared guestbook backed by Supabase.

The frontend uses the Supabase project URL and publishable key in `js/guestbook.js`. A publishable key is intended for browser use; never put a `service_role` or secret key in frontend code.

The app expects a `public.wedding_wishes` table with:
- `id` (uuid, primary key)
- `name` (text)
- `message` (text)
- `created_at` (timestamptz)

Enable Row Level Security. The browser needs anonymous `SELECT` and `INSERT` access only. Do not grant anonymous users `UPDATE`, `DELETE`, or table ownership. Add anti-spam protection (for example, Cloudflare Turnstile plus server-side verification) before broad public promotion.
