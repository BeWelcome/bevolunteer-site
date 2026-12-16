# bevolunteer.org

The website of BeVolunteer, built with [Eleventy](https://www.11ty.dev/) and served by GitHub Pages.
Each change is a pull request: the build runs on the PR, and the site updates when it is merged to `main`.

## How to change a page

You only need a web browser and a free GitHub account. Every suggestion is checked before it goes on the site.

[![Watch the video: how to change a page (about a minute, with sound)](src/assets/guide/how-to-change-a-page.jpg)](https://bewelcome.github.io/bevolunteer-site/assets/guide/how-to-change-a-page.mp4)

1. Open the page on the [site](https://bewelcome.github.io/bevolunteer-site/), scroll to the bottom and click "Suggest a change on GitHub".
2. The first time, click "Fork this repository". This makes your own copy.
3. Change the text, then click "Commit changes...".
4. Say in one sentence what you changed, then click "Propose changes".
5. Click "Create pull request", and once more on the next page. Without this step we can't see your change.

A maintainer checks it, and the site updates a few minutes after the approval. Stuck? Write to sysadmin@bevolunteer.org.

## Where things are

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
