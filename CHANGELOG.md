# Changes

## Unreleased

- Introduce offline web source, a Python JSON inspector and shared regression cases.
- Fix the old CLI's V1 colorimetry edit. Require explicit experimental short V1 opt-in. Reject unsupported writes.
- Guard CTA output against bad checksums, structural warnings and duplicate Dolby blocks. Decode extended VICs, HDMI Forum SCDB, DSC and unspecified HDR luminance.
- Replace bundled utilities and the spreadsheet with source links. Add recovery, verification and [research notes](docs/research.md).
- Document [LG C1 Dolby Vision playback over HDMI](docs/research.md) with Kodi DV Test Build 4, including earlier black-screen tests. DVFW still makes no automatic system changes.

- Clarify the DVFW setup on the README, highlight the confirmed LG C1 playback result and provide a separate Kodi reproduction guide. Add detailed EDID safety checks and move version-specific details and optional CLI instructions to the technical guide.

[Previous guide and updates](https://github.com/balu100/dolby-vision-for-windows/blob/126ddb4fe21bda0540c0a3ba6a805f05198d4703/README.md)
