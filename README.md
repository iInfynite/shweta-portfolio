# Shweta Jadhav

Graphic design portfolio for Shweta Jadhav, based in Pune. One scrolling page covers the introduction, selected work, about, portfolio, services, and contact.

Open `index.html` in a browser, or run it locally:

```bash
python3 -m http.server 8088
```

Then visit [http://127.0.0.1:8088](http://127.0.0.1:8088).

## Preview

Desktop home. The wordmark sits in a frosted bar, and the portrait fills the right half of the first screen.

<p align="center">
  <img src="screenshots/desktop-home.png" alt="Desktop home: Shweta Jadhav wordmark, introduction, and portrait" width="920">
</p>

Selected work and the portfolio grid. Artwork keeps its own proportions, so posters, logos, and banners are not cropped.

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="screenshots/desktop-featured.png" alt="Desktop selected work panel with one featured design" width="100%">
    </td>
    <td width="50%" align="center" valign="top">
      <img src="screenshots/desktop-portfolio.png" alt="Desktop portfolio grid with logo filter pills" width="100%">
    </td>
  </tr>
</table>

Phone layout. The logo stays fixed at the top, and Home, About, Portfolio, Services, and Contact sit in a bottom bar.

<table>
  <tr>
    <td width="50%" align="center">
      <img src="screenshots/mobile-home.png" alt="Mobile home with portrait, name, and bottom navigation" width="240">
    </td>
    <td width="50%" align="center">
      <img src="screenshots/mobile-portfolio.png" alt="Mobile portfolio with scrolling filter pills and full artwork" width="240">
    </td>
  </tr>
</table>

| Screen | File | What it shows |
| --- | --- | --- |
| Desktop home | `screenshots/desktop-home.png` | Wordmark, intro, portrait |
| Desktop selected work | `screenshots/desktop-featured.png` | Dark feature panel and one piece |
| Desktop portfolio | `screenshots/desktop-portfolio.png` | Filter pills and the logo grid |
| Mobile home | `screenshots/mobile-home.png` | Stacked intro and bottom navigation |
| Mobile portfolio | `screenshots/mobile-portfolio.png` | Horizontal filters and full images |

## For designers

The page is a paper-colored editorial layout with one rose accent. Headings use [Syne](https://fonts.google.com/specimen/Syne). Body text uses [Manrope](https://fonts.google.com/specimen/Manrope).

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#1c1416` | Headings, wordmark, primary buttons |
| Muted | `#6e5c63` | Body copy |
| Rose | `#9e0042` | Accent line, active states, wordmark stroke |
| Paper | `#f3eee8` | Page background |

Sections, in scroll order:

1. **Home** introduces the designer and the portrait.
2. **Selected work** is a dark panel with one featured piece and a link into the grid.
3. **About** holds the short bio and contact facts.
4. **Portfolio** filters Logos, Expo Invites, Standees, Banners, and Newspaper. A click opens a lightbox. Arrow keys move between pieces in the current filter.
5. **Services** lists logo, flat design, graphic design, photography, branding, and online support.
6. **Contact** shows phone, email, and Pune.

Portfolio images should stay uncropped. `css/glass.css` uses `object-fit: contain` and the image’s natural height, so a wide banner and a square logo can sit in the same grid.

## For developers

Static HTML, CSS, and JavaScript. No build step.

| Path | Role |
| --- | --- |
| `index.html` | The live single-page site. Anchors: `#home`, `#featured`, `#about`, `#work`, `#services`, `#contact` |
| `css/glass.css` | Current layout, type, navigation, portfolio, and the phone bar |
| `css/style.css`, `css/default.css`, `css/portfolioPage.css` | Earlier styles still loaded under the new layer |
| `js/portfolioPage.js` | Filter buttons and the lightbox |
| `img/logo/mark.svg` | Wordmark accent |
| `img/portfolio/` | Artwork, grouped by category |
| `img/home/` | Portrait |
| `about.html`, `services.html`, `contact.html`, `portfolio.html` | Older pages. Each one links back to `index.html` |

On screens `768px` and below, the header locks to the top and the section links become a floating bottom bar. The active link follows the section in view.

### Add a piece

1. Put the image in the matching folder under `img/portfolio/`.
2. In `index.html`, inside `#work`, copy a `.portfolio-item` block.
3. Set the filter class to one of `logo-designs`, `expo-invite`, `standee-designs`, `banner-designs`, or `news-paper`.
4. Point both the link `href` and the `img` `src` at the new file.

The filter starts on Logo Design. The lightbox only walks through pieces that are visible for the selected filter.
