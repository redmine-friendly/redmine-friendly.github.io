# Redmine Friendly documentation

Source of <https://redmine-friendly.github.io/>, the documentation of the Redmine Friendly theme and plugins.

## Edit the site

Needs Python 3.10 or newer.

```sh
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/mkdocs serve
```

Pages are in `docs/en/`. A push to `main` builds and publishes the site. `mkdocs build --strict` must pass.

## Add a language

1. Create `docs/cs/` and translate the pages you want. Pages and pictures that are missing fall back to English.
2. Uncomment the `cs` block in `mkdocs.yml` and add `nav_translations` for the menu.

## Screenshots

The pictures come from a disposable Redmine with invented data. It needs Docker, Node.js and the GitHub CLI.

```sh
cd demo
npm install
npx playwright-core install chromium-headless-shell
./run.sh up                # http://127.0.0.1:3056
node shots.mjs             # all pictures, or: node shots.mjs checklists
node compress.mjs
./run.sh down
```

Product versions are at the top of `demo/run.sh`. Update the version table in `docs/en/releases.md` together with them.

## License

Text and screenshots: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code in this repository: [MIT](LICENSE). The Redmine Friendly name, logo and icons are not covered by these licenses. The Figtree font has its own license, see `docs/en/assets/fonts/OFL.txt`.

Redmine Friendly is an independent community project. It is not affiliated with or endorsed by the Redmine project.
