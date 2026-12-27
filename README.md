# eyalsec.github.io

The index of everything EyalSec publishes in the open, live at
**[eyalsec.github.io](https://eyalsec.github.io)**: the deliberately vulnerable
demo apps, the open-source tools that read your EyalSec events, the live status
page, and the guides.

[![Website](https://img.shields.io/badge/website-eyalsec.com-e8b04b)](https://eyalsec.com)
[![Docs](https://img.shields.io/badge/docs-user%20guide-2a2c27)](https://eyalsec.com/docs)

EyalSec follows untrusted data through your running program and reports when
it reaches a SQL query, a shell command, a deserializer or a file path. If you
are looking for the product itself, create your account at
[eyalsec.com](https://eyalsec.com/register). Your first month is free, and you
add machines with no card. To write to us, use
[Contact](https://eyalsec.com/contact).

## What is here

One static page and nothing to build:

| Path | What it is |
|---|---|
| `index.html` | The page, with its CSS inline so it renders in one request |
| `assets/site.js` | Optional extras: the live status board, read from [EyalSec/status](https://github.com/EyalSec/status), and any public repository added since the page was last edited, read from the GitHub API. Without it the page is complete. |
| `assets/fonts/` | Space Grotesk and IBM Plex, served from this site so the page makes no third-party requests for them |
| `llms.txt` | The same index as plain text, for language models |
| `404.html` | The not-found page for this domain |

`eyalsec.github.io/status/` and `eyalsec.github.io/vulnerable-javascript/` are
published from their own repositories; this one only links to them.

## Run it locally

```bash
python3 -m http.server 8000 --bind 127.0.0.1
# then open http://127.0.0.1:8000
```

## Adding a repository

Add an `<li class="item">` to the matching section of `index.html` and a
`ListItem` to the JSON-LD at the top. Until you do, a new public repository
still appears under "Newer repositories", straight from GitHub.

## Questions

support@eyalsec.com. A vulnerability in EyalSec goes to security@eyalsec.com,
under our [disclosure policy](https://eyalsec.com/legal/vulnerability-disclosure).

## Find EyalSec

[Website](https://eyalsec.com) · [Python security guides](https://eyalsec.com/docs/python-security-guides) · [Live attack demo](https://vp.eyalsec.com) · [YouTube](https://www.youtube.com/@EyalSec) · [LinkedIn](https://www.linkedin.com/company/eyalsec/) · [X](https://x.com/eyalsec) · [Bluesky](https://bsky.app/profile/eyalsec.com) · [DEV](https://dev.to/eyalsec) · [Medium](https://medium.com/@eyalsec_team) · [HackerOne](https://hackerone.com/eyalsec) · [PyPI](https://pypi.org/project/es-python/)

## License

MIT for the page and its code; see [LICENSE](LICENSE). The fonts in
`assets/fonts/` are under the SIL Open Font License 1.1.
