# Licensing and provenance

## MIT scope

The [MIT license](LICENSES/MIT.txt) applies to balu100's original work in the following files in the current tree:

| Area | Covered work |
|---|---|
| Python | [VsvdbInfo.py](VsvdbInfo.py) and the rewritten [enable_dolby_vision_hdmi.py](enable_dolby_vision_hdmi.py) |
| Browser | Original DVFW HTML, CSS and JavaScript in [web/index.html](web/index.html) |
| Development | Tests in `tests/`, CI workflow, issue forms and pull request template in `.github/` |
| Documentation | Original text in `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md` and `docs/*.md` |

This grant does not cover third-party contributions, externally supplied sample data, logos, screenshots (`app.png`, `displaysettings.png`, `docs/web-tool.png`) or external software. It does not relicense older revisions or earlier hosted copies. Keep the copyright and permission notice with copies or substantial portions of the covered software.

## Provenance

- The [CLI rewrite](https://github.com/balu100/dolby-vision-for-windows/commit/7e20468) retained the filename and function name. The earlier implementation included work by [sam-6174](https://github.com/balu100/dolby-vision-for-windows/pull/3) and [Chaython](https://github.com/balu100/dolby-vision-for-windows/pull/19).
- The [earlier guide](https://github.com/balu100/dolby-vision-for-windows/blob/126ddb4fe21bda0540c0a3ba6a805f05198d4703/README.md) includes contributions from sam-6174, Chaython, PisoMojado and Andy2244. Credit to dogelition for the initial guide. See [acknowledgements](README.md#acknowledgements).
- [edid-decode](https://github.com/gjasny/v4l-utils/blob/v4l-utils-1.32.0/utils/edid-decode/parse-cta-block.cpp) is an MIT reference. Copyright 2006-2012 Red Hat, Inc.; Copyright 2018-2020 Cisco Systems, Inc. and/or its affiliates. All rights reserved. See the [MIT terms](LICENSES/MIT.txt). Additional parser references are linked in [technical notes](docs/technical.md). These are implementation references, not a normative Dolby specification.

## Historical packages

Removed from the current tree, not purged from Git history. SHA-256 values identify the versions at [126ddb4](https://github.com/balu100/dolby-vision-for-windows/tree/126ddb4fe21bda0540c0a3ba6a805f05198d4703), not later downloads. Matching a download does not establish safety or permission to redistribute.

| Artifact | SHA-256 | Status |
|---|---|---|
| [AW EDID Editor](https://www.analogway.com/products/aw-edid-editor) 3.0.20 Windows EXE | D957CDDBF110810EBB0A8E29DB3AE59AACEC5EBF4D44FC1D350E711F8AF77B17 | Vendor EXE matched; redistribution permission unverified |
| [CRU](https://www.monitortests.com/forum/Thread-Custom-Resolution-Utility-CRU) 1.5.2 ZIP | C92E4255A897D6D97295724E5934A5315238A63BB8E0B8B320C5F9B21EB0F531 | Official ZIP matched. ToastyX permits copying and distribution with copyright and permission notice in Info.txt |
| [V2 workbook](https://discourse.coreelec.org/t/edid-override-injecting-a-dolby-vsvdb-block/51510) | 2236002534113B6053A4EF6EACCEA366120F17D66F2FAC1732DB824961C473C1 | Macro-enabled; no verified redistribution grant. Thanks to djnice. Metadata references Chris Nappi and [xnappo](https://github.com/xnappo/ez_dv_edid_fw). Not a V1 authority |
