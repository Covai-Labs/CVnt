# cvnt

Lightweight [JSON Resume](https://jsonresume.org/) CLI and library with **single-page PDF export by default**.

- **Single-page PDF by default:** Automatically measures content height and exports any theme onto a single continuous page.
- **Any theme:** Supports both ESM and CommonJS `jsonresume-theme-*` packages.
- **CLI & Node.js API:** Use from the terminal or import `render`, `renderText`, `pdf`, `init`, and `validate` programmatically.
- **TypeScript & JSONC:** Ships with full TypeScript types and strips comments from `resume.json`.

## Installation

Upgrading from `@deadrat/cvnt`? Replace it with `@covai/cvnt` in your dependencies and imports. The `cvnt` command stays the same.

```shell
npm install @covai/cvnt jsonresume-theme-even # or any jsonresume-theme-*
```

## Quick Start

```shell
cvnt init
cvnt export -t jsonresume-theme-even
```

## Commands

### `export`

Export resume to PDF (single-page by default).

```shell
cvnt export [filename] [options]
```

Options:

- `-o, --output`: Output filename (default: `<filename>.pdf`)
- `-t, --theme`: Theme to use (or set `meta.theme` in your resume)
- `-s, --single-page`: Render exact-height single-page PDF (default)
- `-m, --multi-page`: Render standard paginated PDF
- `-w, --width`: Target page width (default: `242mm`)
- `--height`: Target page height (requires `--multi-page`)
- `-f, --format`: Paper format, e.g., `A4`, `Letter` (requires `--multi-page`)
- `--puppeteer-arg`: Extra Puppeteer launch argument
- `--stdin`: Read resume from standard input
- `-h, --help`: Displays this message

### `render` (default)

Render resume to HTML.

```shell
cvnt render [filename] [options]
```

Options:

- `-o, --output`: Output filename (default: `<filename>.html`)
- `-t, --theme`: Theme to use
- `--stdin`: Read resume from standard input
- `--about`: Show what `cvnt` stands for
- `-h, --help`: Displays this message

### `text`

Write plain text to `<basename>.txt` in the current directory. The default
`ats` theme labels fields. The `standard` theme uses headings and bullets.
Text themes are independent of the HTML theme in `meta.theme`.

```shell
cvnt text resume.json
cvnt text resume.json --theme standard -o readable.txt
cvnt text --stdin --no-labels --dates iso -o - < resume.json
cvnt themes
```

Use `-t, --theme` to select a text theme, `--dates human` (default) or
`--dates iso` for dates, and `-o, --output -` to write to stdout.

For text-only installations, use `npm install --omit=optional @covai/cvnt`.
A normal installation includes Puppeteer for PDF export.

#### Migrating from resume-text

Replace `resume-text render` with `cvnt text` and `resume-text themes` with
`cvnt themes`. For the renderer, custom themes, helpers and TypeScript types,
change imports from `resume-text` to `@covai/cvnt/text`. Use the CVnt CLI
for commands. The root `render` function still produces HTML.

```js
import { renderText } from '@covai/cvnt'
import { renderWith, standard } from '@covai/cvnt/text'

const atsText = renderText(resume, { sections: ['basics', 'work', 'skills'] })
const readable = renderWith(resume, standard, { dates: 'iso' })
```

### `init` (alias `create`)

Create a sample `resume.json`.

```shell
cvnt init [filename]
```

### `validate`

Validate a resume against the JSON Resume schema.

```shell
cvnt validate [filename] [--stdin]
```

## Resume `meta` Options

You can configure defaults directly in your `resume.json`:

```json
{
  "meta": {
    "theme": "jsonresume-theme-even",
    "singlePage": true,
    "pdfRenderOptions": {
      "width": "210mm"
    }
  }
}
```

CLI flags always take precedence over `meta` fields. See [examples](examples) for more usage patterns.

## Acknowledgements

CVnt is a fork of [resumed](https://github.com/rbardini/resumed). Thank you to [Rafael Bardini](https://github.com/rbardini) and the resumed contributors for building the original JSON Resume CLI and library.

---

<!-- cvnt:start -->

**cvnt** stands for _CV Node Toolkit_
<!-- cvnt:end -->

Any resemblance to other words is a coincidence of the alphabet.
