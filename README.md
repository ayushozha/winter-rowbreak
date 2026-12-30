# Rowbreak

Audit out-of-sample regression error with a holdout that keeps training rows and evaluation rows separate.

[Open Rowbreak](https://winterlabs.srv1165436.hstgr.cloud/rowbreak/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/rowbreak/watch.html) · [Read the project notes](projects/rowbreak/README.md)

[![Rowbreak film poster](projects/rowbreak/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/rowbreak/watch.html)

Built for [Strela Challenge](https://www.kaggle.com/competitions/strela-challenge). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/rowbreak/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/rowbreak/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py rowbreak
```

To test the hosted app and film playback, run `python test/flows.py rowbreak --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/rowbreak/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/5d3616e57bce4971c62e578f319882a668e2f0c1/projects/rowbreak/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/5d3616e57bce4971c62e578f319882a668e2f0c1/motion/rowbreak) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/rowbreak.mp4). The film’s SHA-256 digest is `66caba4074f86b7d35d2638d35c1efea61c988bffeb56463e24cd721387ce798`.
