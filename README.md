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
- English and a full Arabic version with right-to-left layout, one tap apart
- Search details on every live page: title, description, sharing tags, language links and schema.org opening hours and contact details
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
5. For Arabic, add an `ar` block with the same fields (`name`, `kind`, `city`, `tagline`, `cta`, `address`, `about`, `highlights`, `services`, `hours`). Anything left out shows in English.
6. Open `index.html#<client-id>` to see it, or `index.html#<client-id>/ar` for Arabic.

## Publish a client's site

1. In the client's file, remove `"sample": true` and set `site_url` to the final address, such as `"https://example.com/"`. You can also set `country` (`"OM"` or `"AE"`) and `image`, an `https://` link to a photo for shared links.
2. Run `npm run build` (Node.js 20 or later, nothing to install). To build one client: `node tools/build.mjs <client-id>`.
3. Upload the contents of `sites/<client-id>/`. It holds the English page, the Arabic page in `ar/`, `sitemap.xml` and `robots.txt`. The pages are plain HTML, so search engines can read all of the text.

Keep real clients in a private repository. The samples here are marked as not real, and their pages ask search engines not to list them.

Have a native speaker check the Arabic before a client's site goes live, including the sample text if you reuse it.

## Run

Serve the folder with any static server, for example `python3 -m http.server`, and open it in a browser. Opening `index.html` directly from disk won't load the JSON files. The built pages in `sites/` do open from disk.

Run `npm test` for the page and search-detail tests.

## Test checklist

- [ ] Each sample client loads from the preview bar and from `index.html#<client-id>`
- [ ] WhatsApp, call and Google Maps buttons open the right number and place
- [ ] العربية opens the Arabic version: right-to-left, Arabic services, prices and hours
- [ ] Today's row is marked in opening hours
- [ ] Phone width (390px): no sideways scrolling
- [ ] With reduced motion turned on, nothing animates
- [ ] A client with a single entry in `clients/index.json` shows no preview bar

## Security notes

- Client files are treated as text: every value is escaped, colours must be hex codes, fonts must be plain names, and only `https://` map links are used.
- Don't put private client data in a public repo; phone numbers and addresses on a live site are public anyway.

## Files

- `clients/`: one JSON file per client
- `js/site.js`: turns a client file into a page
- `css/site.css`: layouts and styles
- `tools/build.mjs`: writes the ready-to-host pages in `sites/`
- `index.html`: preview with all clients

## Credits

Made by Faijas · [AutoTechServe](https://autotechserve.com/)

## License

[MIT](LICENSE)
