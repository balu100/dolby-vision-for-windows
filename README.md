# DVFW | Dolby Vision for Windows

[![Parser tests](https://github.com/balu100/dolby-vision-for-windows/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/balu100/dolby-vision-for-windows/actions/workflows/tests.yml)

Want to watch Dolby Vision movies from your Windows PC over HDMI? DVFW helps you check and, if needed, edit the capabilities your TV reports to Windows.

## Dolby Vision playback confirmed

On December 27, 2026, I got Dolby Vision working on an **LG C1 at 4K 60 Hz** with Windows 11, an RTX 4070 Ti and an unofficial Kodi 22 build. The TV showed its Dolby Vision popup, the video played with natural-looking colors and sound, and Glasshouse reported Dolby Vision.

This confirms Profile 5 playback on my setup, not system-wide Windows Dolby Vision or universal TV support. [Test setup, changes and Kodi logs](docs/research.md).

## 1. Try Dolby Vision in Kodi first

Start with [Kodi 22 DV Test Build 4 by dane-9](https://github.com/dane-9/xbmc-windows-dv/releases/tag/dv-test-build-4), without editing the EDID.

**What you need:** a TV that supports TV-led Dolby Vision, an NVIDIA GPU with driver 551.23 or newer, and HDMI from the NVIDIA GPU to the TV or AVR (not a DisplayPort-to-HDMI adapter).

1. On the Kodi release page, under **Assets**, download `Kodi-DV-TB4-Portable.zip` (not the Setup EXE, which replaces an installed Kodi). Right-click the ZIP, choose **Extract All**, then run `Start Kodi (portable).cmd`.
2. In Kodi, open **Settings → System Information → Video** to check the detected HDR formats.
3. Go to **Settings → Player → Videos**. Set the settings level to **Advanced** and turn on **Send Dolby Vision to the display**.
4. Make sure **Adjust display refresh rate** is not Off. If Windows HDR is on, also enable **Adjust display HDR mode** under **Settings → System → Display**.
5. Play a known local Dolby Vision clip (Profile 5 was used in my test).

If the TV shows its own Dolby Vision popup or picture mode, the video plays with natural-looking colors, and audio works, **you're done!** No EDID changes are needed. A badge in Windows or Kodi alone is not proof.

The portable build keeps its own settings and library. This is a community test build, not an official Kodi release.

**Missing the Dolby Vision option?** Check the build, Advanced settings, HDMI connection and GPU driver. If correct, continue below. If the option is there but playback fails, see [Troubleshooting](#3-troubleshooting).

## 2. If the Dolby Vision option is missing: check your display's EDID

EDID is the data your TV sends to Windows to describe what it supports. On my LG C1, a capability edit made the Kodi option appear. This cannot add hardware support.

> [!WARNING]
> An EDID override can cause a black screen or remove display modes. Back up your settings, keep a way to recover the desktop and read [Recovery](docs/recovery.md) and [CRU compatibility notes](docs/setup.md#before-editing) before applying changes.

### A. Export and inspect your own display

1. Download [Custom Resolution Utility (CRU)](https://www.monitortests.com/forum/Thread-Custom-Resolution-Utility-CRU) and [AW EDID Editor](https://www.analogway.com/products/aw-edid-editor).
2. Extract CRU, run `CRU.exe`, select your active display and export a binary file named `original.bin`. Keep it unchanged; it contains the current settings (including any existing override).
3. Open a copy in AW EDID Editor's Advanced Mode. Under **CEA Extension**, find **Vendor-Specific Video** with IEEE OUI **53318** (`0x00D046`). Copy its **Payload (HEX String)**. If missing, stop; never copy another TV's block.
4. Open the [DVFW web tool](https://dvfw.netlify.app/). Paste the HEX into **VSVDB Input** and click **Decode**. Inspect the complete 128-byte CTA extension when available ([how to extract it](docs/setup.md#check-the-complete-cta-extension)).

This only previews the change; the tool never writes display settings.

### B. Preview the change

For the supported V2 layout, click **Advertise LLDV-HDMI (V2)** and then **Copy Output Payload**.

This was the difference on my LG C1:

```diff
- 48 03 76 82 5E 6D 95
+ 48 03 77 82 5E 6D 95
```

Use your own result, not this example. **Stop if read-only, unchanged or there are unresolved layout/checksum warnings.** Don't bypass a blocked CTA edit using just a payload. [V1 is different and experimental](docs/technical.md).

### C. Apply and test

1. Back in AW EDID Editor, replace only the original Dolby payload and save as `modified.bin`.
2. [Compare both files](docs/setup.md#compare-before-importing): only the intended Dolby bit and the CTA checksum should differ, with all other blocks/timings retained.
3. In CRU, select the same display, import `modified.bin`, check all original extensions and modes, then click **OK** to save.
4. Save your work and run CRU's included restart utility. If the display doesn't return after 15 seconds, press F8 **while the utility is active** to temporarily unload all overrides. [Recovery](docs/recovery.md).
5. Re-export to confirm the edit, then retry section 1 with the same mode and clip. Restore previous settings if there is no benefit.

[Detailed EDID instructions and checks](docs/setup.md)

## 3. Troubleshooting

**Dolby Vision popup but black video with sound:** the popup means the TV switched modes, but playback has not succeeded. Try 3840 × 2160 at 60 Hz if your display supports it, check Kodi's refresh-rate and HDR settings from section 1 and, if NVIDIA RTX Super Resolution is already enabled at a fixed quality level, set it to Auto ([Kodi release notes](https://github.com/dane-9/xbmc-windows-dv/releases/tag/dv-test-build-4)).

On my LG C1, the successful test used 60 Hz with the 4096 × 2160 modes removed in CRU. We didn't isolate which change mattered, so don't remove modes by default. DVFW can flag these modes from a full CTA extension but never removes them. [Read the test notes](docs/research.md).

**The screen went black after a CRU change:** don't keep changing bytes. Use [Recovery](docs/recovery.md) to restore your display.

**Still stuck?** [Report your results](https://github.com/balu100/dolby-vision-for-windows/issues/new/choose). Include the display model, GPU, driver, Dolby Vision profile and what the TV actually showed. Please omit serial numbers and personal information.

## DVFW tools and documentation

- [Open the web tool](https://dvfw.netlify.app/). Want to try it without your own data? Click **Load v2 payload sample**, then preview the edit. Do not apply a sample to your display.
- To use it offline, [download the project ZIP](https://github.com/balu100/dolby-vision-for-windows/archive/refs/heads/main.zip), extract it and open `web/index.html`. The hosted and local versions may differ.
- [Python command-line alternative and supported payload versions](docs/technical.md). Python is optional; the tools do not write display settings.
- [Display reports](docs/compatibility.md), [verification guide](docs/verification.md), [Windows mode discussion](https://github.com/balu100/dolby-vision-for-windows/issues/17) and [V1 reports](https://github.com/balu100/dolby-vision-for-windows/issues/45).
- [Contributing and tests](CONTRIBUTING.md) · [Changes](CHANGELOG.md) · [Earlier updates](https://github.com/balu100/dolby-vision-for-windows/blob/126ddb4fe21bda0540c0a3ba6a805f05198d4703/README.md#updates)

<details>
<summary>Screenshots</summary>

![Browser showing the V2 CTA sample, its input and the proposed output](docs/web-tool.png)

![Windows recognizing Dolby Vision](displaysettings.png)

![Dolby Vision indicator inside the player](app.png)

The Windows and player screenshots show recognition, not the TV popup or verified HDMI playback.

</details>

## License

The [MIT license](LICENSES/MIT.txt) covers balu100's original work in the current Python and browser tools, tests and documentation. See [scope and exclusions](THIRD_PARTY_NOTICES.md) for samples, screenshots and earlier contributions.

DVFW is an independent community project, not affiliated with Dolby Laboratories, Microsoft or display manufacturers.

## Acknowledgements

- Special thanks to [dogelition](https://linustechtips.com/topic/1145733-get-dolby-vision-instead-of-hdr10-on-windows-10/?do=findComment&comment=16314256) for the initial guide.
- Thanks to [djnice](https://github.com/balu100/dolby-vision-for-windows/issues/1) for the VSVDB Calc tool.
- Thanks to [sam-6174](https://github.com/sam-6174), [Chaython](https://github.com/Chaython), [PisoMojado](https://github.com/PisoMojado) and [Andy2244](https://github.com/Andy2244) for contributing code, documentation and display examples.
