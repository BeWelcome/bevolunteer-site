# bevolunteer.org

The website of BeVolunteer, built with [Eleventy](https://www.11ty.dev/) and served by GitHub Pages.
Each change is a pull request: the build runs on the PR, and the site updates when it is merged to `main`.

## Change something

| You want to | Edit |
|---|---|
| Change the text of a page | `src/<page>.md`, or click "Suggest a change on GitHub" at the bottom of the page |
| Add an annual report, statement, budget or Board minutes | add the PDF to `files/<year>/` and one line to `src/_data/documents.json` |
| Change the Board members | `src/board.md`, and the same file in `src/fr`, `src/es` and `src/de` |
| Change a translated page | `src/<lang>/<page>.md`; menus, home page and labels are in `src/_data/i18n/<lang>.json` |
| Change the menu, contact address or legal details | `src/_data/site.json` |

## Run it locally

```
npm ci
npm start        # http://localhost:8080
```

`PREVIEW=1 npx eleventy` builds a copy with relative links, to open from disk.
