# DVFW | Dolby Vision for Windows

[![Parser tests](https://github.com/balu100/dolby-vision-for-windows/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/balu100/dolby-vision-for-windows/actions/workflows/tests.yml)

Does your TV play Dolby Vision in its own apps but not from your Windows PC? DVFW shows what your display tells Windows over HDMI and lets you preview a change **without touching your display settings**.

> [!TIP]
> **Dolby Vision playback worked over HDMI on an LG C1 at 4K 60 Hz.**
> The TV showed its own Dolby Vision popup, the video played with natural-looking colors, and audio worked. The maintainer tested a Profile 5 clip on Windows 11 with an RTX 4070 Ti and an unofficial Kodi build. [See the exact setup and earlier black-screen tests](docs/research.md).

**[Open web tool](https://dvfw.netlify.app/) · [Step-by-step setup](docs/setup.md) · [Display reports](docs/compatibility.md) · [Restore settings](docs/recovery.md)**

> [!WARNING]
> Applying an EDID override can cause a black screen or remove refresh rates. Back up your own display data and read [Recovery](docs/recovery.md) first. Do not copy another display's settings. DVFW cannot add hardware support or certify a display.

## Get started

1. **Try a sample.** In the web tool, select **Load v2 payload sample**. No downloads or hardware changes are needed.
2. **Check your display.** Follow the [setup guide](docs/setup.md) to export its capability data (EDID) and find the Dolby Vision block (VSVDB). Paste that block into the tool. A complete 128-byte CTA extension also lets the tool check its checksum.
3. **Compare before applying.** Stop if the tool marks the block as read-only or the output matches the input. A TV can advertise Dolby Vision without advertising the specific V2 LLDV-HDMI mode. If you apply a change, follow the guide and [verify playback on the TV](docs/verification.md).

For the version tested in this repository, [download the project ZIP](https://github.com/balu100/dolby-vision-for-windows/archive/refs/heads/main.zip), extract it and open [web/index.html](web/index.html) in your browser. The hosted version may differ. The local tool works offline; Python is optional.

![Browser showing the V2 CTA sample, its input and the proposed output](docs/web-tool.png)

## What worked on the LG C1?

With Kodi DV Test Build 3, the TV switched modes but the picture stayed black. Playback worked with [dane-9's Kodi 22 DV Test Build 4](https://github.com/dane-9/xbmc-windows-dv/releases/tag/dv-test-build-4) after two changes on this setup:

- **Missing Kodi option:** Changing `76` to `77` in the C1's V2 payload made the Dolby Vision output option appear.
- **Black picture with sound:** The maintainer reported that removing the 4096x2160 modes in CRU resolved the black screen. The 3840x2160 modes were retained.

These are observations from one PC and TV, not required steps for every display. Paste a **128-byte CTA extension** to check for advertised 4096x2160 modes. The warning is informational only: DVFW never removes resolutions. [Read the test notes](docs/research.md) before changing any timings.

| Windows display settings | Video player |
|---|---|
| ![Windows recognizing Dolby Vision](displaysettings.png) | ![Dolby Vision indicator inside the player](app.png) |

These screenshots show Windows and player recognition, not the TV popup. Neither alone proves correct HDMI output. See [other display reports](docs/compatibility.md), [Windows mode discussion](https://github.com/balu100/dolby-vision-for-windows/issues/17) and [V1 reports](https://github.com/balu100/dolby-vision-for-windows/issues/45).

## What changes?

In this LG C1 example, only the lowest bit of the third byte changes. The display now advertises an additional low-latency HDMI mode (LLDV-HDMI). The target peak luminance (774.87 nits) and color coordinates stay the same.

```diff
- 48 03 76 82 5E 6D 95
+ 48 03 77 82 5E 6D 95
```

<details>
<summary>Supported VSVDB versions and edit restrictions</summary>

| Payload | Read | Edit policy |
|---|---|---|
| V0, 17-27 bytes | Known fields and trailing data | No documented toggle |
| V1 short, 7 bytes | Raw LL bits and colorimetry | Experimental LL only for 00/01; 01 stays unchanged |
| V1 long, 10 bytes | Explicit primaries | Read-only: conflicting references |
| V2, 7 bytes | Interface, PQ and primaries | Advertise LLDV-HDMI, except reserved 4:4:4 mode |
| Extended V2 or unknown version | Known prefix or raw bytes | Read-only |

LL means low latency. V1 LL is not the V2 HDMI flag. [Field layouts, formulas and source differences](docs/technical.md).

</details>

<details>
<summary>Python command line (3.9+, no extra packages)</summary>

Run from the extracted project directory. Use a raw payload, without the CTA header or Dolby identifier. The first command prints JSON; the second previews a change. Neither writes to the registry.

```console
python VsvdbInfo.py 480376825e6d95
python enable_dolby_vision_hdmi.py 480376825e6d95
```

For short V1, inspect first: `python enable_dolby_vision_hdmi.py --inspect 2618039182697c`. If you understand the [V1 limitations](docs/technical.md), add `--experimental-v1` **instead of** `--inspect` to preview a change. V1 low latency is not the V2 HDMI flag.

</details>

## Contribute

[Report a display or bug](https://github.com/balu100/dolby-vision-for-windows/issues/new/choose) · [Run the tests](CONTRIBUTING.md) · [Changes](CHANGELOG.md) · [Earlier updates](https://github.com/balu100/dolby-vision-for-windows/blob/126ddb4fe21bda0540c0a3ba6a805f05198d4703/README.md#updates)

Include your display model, GPU, driver and what the TV actually showed. Please omit serial numbers and personal information.

## License

The [MIT license](LICENSES/MIT.txt) covers balu100's original work in the current Python and browser tools, tests and documentation. See [scope and exclusions](THIRD_PARTY_NOTICES.md) for samples, screenshots and earlier contributions.

DVFW is an independent community project, not affiliated with Dolby Laboratories, Microsoft or display manufacturers.

## Acknowledgements

- Special thanks to [dogelition](https://linustechtips.com/topic/1145733-get-dolby-vision-instead-of-hdr10-on-windows-10/?do=findComment&comment=16314256) for the initial guide.
- Thanks to [djnice](https://github.com/balu100/dolby-vision-for-windows/issues/1) for the VSVDB Calc tool.
- Thanks to [sam-6174](https://github.com/sam-6174), [Chaython](https://github.com/Chaython), [PisoMojado](https://github.com/PisoMojado) and [Andy2244](https://github.com/Andy2244) for contributing code, documentation and display examples.
