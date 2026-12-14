# Licensing and provenance

The [MIT license](LICENSES/MIT.txt) applies to the new VsvdbInfo.py implementation, tests, CI workflow, issue forms and original documentation in docs/ on this branch. No blanket relicensing of older contributions, samples, branding, screenshots, the previously hosted web tool or external software is implied.

## Pending before a repository-wide grant

- Review the CLI history, including [sam-6174](https://github.com/balu100/dolby-vision-for-windows/pull/3) and [Chaython](https://github.com/balu100/dolby-vision-for-windows/pull/19). The CLI implementation was replaced on dev; the old name and entry point are preserved.
- Check historical README contributions by sam-6174, Chaython, PisoMojado and Andy2244. Credit to dogelition for the original guide. Confirm rights for app.png, displaysettings.png and the [hosted web source](https://dvfw.netlify.app/) before extending the grant. Obtain permission for retained third-party expression or replace it.
- [edid-decode](https://github.com/gjasny/v4l-utils/blob/v4l-utils-1.32.0/utils/edid-decode/parse-cta-block.cpp) is an MIT reference. Copyright 2006-2012 Red Hat, Inc.; Copyright 2018-2020 Cisco Systems, Inc. and/or its affiliates. All rights reserved. See the [MIT terms](LICENSES/MIT.txt). Additional parser references are linked in [technical notes](docs/technical.md). These are implementation references, not a normative Dolby specification.

## Historical packages

Removed from the current tree, not purged from Git history. SHA-256 values identify the versions at [126ddb4](https://github.com/balu100/dolby-vision-for-windows/tree/126ddb4fe21bda0540c0a3ba6a805f05198d4703), not later downloads. Matching a download does not establish safety or permission to redistribute.

| Artifact | SHA-256 | Status |
|---|---|---|
| [AW EDID Editor](https://www.analogway.com/products/aw-edid-editor) 3.0.20 Windows EXE | D957CDDBF110810EBB0A8E29DB3AE59AACEC5EBF4D44FC1D350E711F8AF77B17 | Vendor EXE matched; redistribution permission unverified |
| [CRU](https://www.monitortests.com/forum/Thread-Custom-Resolution-Utility-CRU) 1.5.2 ZIP | C92E4255A897D6D97295724E5934A5315238A63BB8E0B8B320C5F9B21EB0F531 | Official ZIP matched. ToastyX permits copying and distribution with copyright and permission notice in Info.txt |
| [V2 workbook](https://discourse.coreelec.org/t/edid-override-injecting-a-dolby-vsvdb-block/51510) | 2236002534113B6053A4EF6EACCEA366120F17D66F2FAC1732DB824961C473C1 | Macro-enabled; no verified redistribution grant. Thanks to djnice. Metadata references Chris Nappi and [xnappo](https://github.com/xnappo/ez_dv_edid_fw). Not a V1 authority |
