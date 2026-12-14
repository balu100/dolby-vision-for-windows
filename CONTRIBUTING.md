# Contributing

Target dev. Keep the web page usable directly from disk and the CLI standard-library only. Use Python 3.9+ (available as python) and Node 22+ from the repository root:

```console
python -m unittest discover -s tests
node tests/test_web.js
```

Add a regression to tests/cases.json for a raw payload. Each pair is input and expected output; null means readable but editing blocked. Use invalid for malformed input. Test full blocks and extension boundaries in test_web.js. Node runs the shipped inline script with a DOM adapter, not a browser layout test.

Before submitting a report, see [verification](docs/verification.md). Include only the minimal non-identifying HEX needed. Never attach a whole EDID with serial numbers or unredacted account information. Use the issue forms when available; GitHub loads them from the default branch.

Document the origin and license of contributions. Do not upload installers, macro workbooks or proprietary specifications. See [licensing scope](THIRD_PARTY_NOTICES.md).
## Optional browser check

With Chrome and Edge installed, run from the project root:

```console
npm install --no-save --no-package-lock --ignore-scripts playwright-core@1.66.0
node tests/browser.cjs
```

This opens the local HTML in isolated headless browsers at 1440, 768, 390 and 320 CSS pixels. Narrow viewports emulate touch, not physical phones. The clipboard is stubbed to verify the text without overwriting the system clipboard. This check is separate from the parser CI.
