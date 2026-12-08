# IS117 group business: peer tutoring booking demo

A small demo of one customer task: a student books one peer tutoring session. It has two versions of the same task so an outside student can try both.

- **Version A, browse first:** https://jishnumukh.github.io/IS117-group-business/
- **Version B, match first:** https://jishnumukh.github.io/IS117-group-business/version-b.html

Everything on the site is made up. The tutors, prices and times are not real, nothing is sent and nothing is paid. A demo booking is saved only in the visitor's own browser.

The research, plan, build record and improvement record for the group live in [docs/research.md](docs/research.md): [Plan](docs/research.md#plan), [Build A/B](docs/research.md#build-ab) and [Improve](docs/research.md#improve).

## Team

| Member           | GitHub username  |
| ---------------- | ---------------- |
| Jishnu Mukherjee | JishnuMukh       |
| Rajveer Sharma   | rajveer-r-sharma |

## Run it

Needs Node 22 or newer.

```sh
npm ci
npm run setup:browser   # one time, installs the test browser
npm start               # http://127.0.0.1:5173
npm run check           # format, lint, rule tests, browser tests
```

`public/` is the whole site. `public/booking.js` holds the demo data and booking rules, `public/ui.js` the parts both versions share, and `version-a.js` and `version-b.js` each page's own steps. Pushes to `main` run the checks and, when GitHub Pages is set to "GitHub Actions", publish `public/`.
