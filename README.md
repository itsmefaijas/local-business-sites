# Local Business Sites

One website template for local businesses. Each client is one JSON file, which sets the content and the whole look: colours, fonts, corner style, layout and hero illustration.

Sample clients (fictional businesses):

| File | Business | Layout |
| --- | --- | --- |
| `clients/qahwa-house.json` | Café, Muscat | poster |
| `clients/al-waha-auto.json` | Garage, Sohar | bold |
| `clients/lumen-lounge.json` | Salon, Dubai | split |

## Add a client

1. Copy one of the files in `clients/` to `clients/<client-id>.json` (lowercase letters, digits and hyphens).
2. Edit the content: name, kind, city, tagline (and `tagline_ar` for Arabic), services with prices, about, highlights, hours, phone, WhatsApp, email, address and a Google Maps link.
3. Set the look in `theme`: `bg`, `ink`, `primary`, `accent`, `surface` (hex colours), `font_head` and `font_body` (any Google Font name), and `radius` (0 for square, 999 for pill buttons). Set `layout` to `poster`, `bold` or `split`, and `art` to `cafe`, `garage` or `salon`.
4. Add the client to `clients/index.json`.
5. Open `index.html#<client-id>` to see it.

For a client's live site, keep only that client in `clients/index.json`; the preview bar hides itself when there is a single client.

## Run

Serve the folder with any static server, for example `python3 -m http.server`, and open it in a browser. Opening `index.html` directly from disk won't load the JSON files.

## Credits

Made by Faijas · [AutoTechServe](https://autotechserve.com/)
