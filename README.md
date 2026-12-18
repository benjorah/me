# Portfolio

My portfolio site, laid out as a whiteboard. Each job and project is a paper held up by a magnet. It is plain HTML, CSS and JavaScript with no build step.

## Run it

```bash
npm start
```

Then open http://localhost:8000.

Run the tests with Node 22 or later:

```bash
npm test
```

## Change the content

| What | Where |
|---|---|
| Name, intro, page title and contact links | `index.html` |
| Jobs | `js/data/jobs.js` |
| Personal projects | `js/data/projects.js` |
| Technologies hidden from or renamed in the menu | `js/data/menu.js` |
| Background drawings | `js/data/drawings.js` |
| Strength of the drawings and marker colors | `css/tokens.css` |

The first three notes of a job show on its paper. All of them show when the paper is opened.

### Papers

Every job and project has a `paper` setting:

```js
paper: { stationery: 'blueprint', color: '#25508d', magnet: '#c62f2f' }
```

- `stationery` is `blueprint`, `legal`, `engineering`, `graph` or `plain`.
- `color` and `magnet` are six-digit hex colors. Text and printed lines switch between dark and light to stay readable.

### Project diagrams and links

A project's `diagram.name` points to a drawing in `js/diagrams/definitions.js`. To link to code or a demo, add entries to `links`:

```js
links: [{ label: 'View the code', url: 'https://github.com/…' }]
```

## Structure

```
css/            one file per part of the page
js/main.js      connects the parts
js/data/        content
js/lib/         shared helpers
js/diagrams/    project diagrams
js/papers/      building and dragging papers
js/board/       background drawings, filter and markers
js/reader/      opening a paper and putting it back
tests/          checks for colors, shapes and content
```

The layout changes at 640px and 1240px. The wider breakpoint is also in `js/lib/media.js`, because papers can only be dragged on a wide board.

## Publish

GitHub Pages can serve the repository as it is. In **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.
