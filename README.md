# Local Business Sites

One website template for local businesses. Each client is one JSON file, which sets the content and the whole look: colours, fonts, corner style, layout and hero illustration.

![Qahwa House sample site](docs/qahwa-house.jpg)

Sample clients (fictional businesses):

| File | Business | Layout |
| --- | --- | --- |
| `clients/qahwa-house.json` | Café, Muscat | poster |
| `clients/al-waha-auto.json` | Garage, Sohar | bold |
| `clients/lumen-lounge.json` | Salon, Dubai | split |

| Garage | Salon |
| --- | --- |
| ![Al Waha Auto Care](docs/al-waha-auto.jpg) | ![Lumen Beauty Lounge](docs/lumen-lounge.jpg) |

## What every site has

- Sticky navigation, illustrated hero with an entrance animation (off when the visitor turns off motion)
- English name and tagline with an optional Arabic line
- Services or menu with prices
- About and highlights
- Opening hours with today marked (Friday handled as the weekend day)
- Address, Google Maps link, call button and a floating WhatsApp button
- "Website by AutoTechServe" footer

## Add a client

1. Copy one of the files in `clients/` to `clients/<client-id>.json` (lowercase letters, digits and hyphens).
2. Edit the content: name, kind, city, tagline (and `tagline_ar` for Arabic), services with prices, about, highlights, hours, phone, WhatsApp, email, address and a Google Maps link.
3. Set the look in `theme`: `bg`, `ink`, `primary`, `accent`, `surface` (hex colours), `font_head` and `font_body` (any Google Font name), and `radius` (0 for square, 999 for pill buttons). Set `layout` to `poster`, `bold` or `split`, and `art` to `cafe`, `garage` or `salon`.
4. Add the client to `clients/index.json`.
5. Open `index.html#<client-id>` to see it.

For a client's live site, keep only that client in `clients/index.json`; the preview bar hides itself when there is a single client.

## Run

Serve the folder with any static server, for example `python3 -m http.server`, and open it in a browser. Opening `index.html` directly from disk won't load the JSON files.

## Test checklist

- [ ] Each sample client loads from the preview bar and from `index.html#<client-id>`
- [ ] WhatsApp, call and Google Maps buttons open the right number and place
- [ ] Today's row is marked in opening hours
- [ ] Phone width (390px): no sideways scrolling
- [ ] With reduced motion turned on, nothing animates
- [ ] A client with a single entry in `clients/index.json` shows no preview bar

## Security notes

- Client files are treated as text: every value is escaped, colours must be hex codes, fonts must be plain names, and only `https://` map links are used.
- Don't put private client data in a public repo; phone numbers and addresses on a live site are public anyway.

## Credits

Made by Faijas · [AutoTechServe](https://autotechserve.com/)

## License

[MIT](LICENSE)
