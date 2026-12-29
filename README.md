# DVFW | Dolby Vision for Windows

[![Parser tests](https://github.com/balu100/dolby-vision-for-windows/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/balu100/dolby-vision-for-windows/actions/workflows/tests.yml)

DVFW is a project to help enable and troubleshoot Dolby Vision on Windows PCs. It lets you inspect the Dolby Vision capabilities your display reports over HDMI and prepare an EDID change when supported.

**[Open DVFW Web Tool](https://dvfw.netlify.app/) · [Setup guide](#setup-guide) · [Display reports](docs/compatibility.md)**

## Dolby Vision playback confirmed!

On **December 27, 2026**, I successfully played Dolby Vision video from Windows over HDMI to my **LG C1 at 4K 60 Hz**. The TV displayed its own Dolby Vision popup, the picture played with natural-looking colors, audio worked, and Glasshouse reported Dolby Vision.

The test used Windows 11, an NVIDIA RTX 4070 Ti, a Profile 5 clip and Kodi 22 DV Test Build 4. [See the exact test setup and logs](docs/research.md) or [reproduce the Kodi test](docs/kodi.md).

This is a confirmed playback result on one setup. Enabling Dolby Vision across Windows, including the system-wide setting, is still being investigated ([issue #17](https://github.com/balu100/dolby-vision-for-windows/issues/17)). DVFW is not a video player, and changing the EDID alone does not guarantee Dolby Vision output.

## Setup guide

If your display supports Dolby Vision but Windows or a player does not recognize it as expected, you can use DVFW to check the display's **EDID** (the data it sends to Windows to describe what it supports). Try your existing setup before changing anything. If playback already works, or if you only want to inspect the data, there is no need to apply an override.

### What you need

Already have HEX from your own display? You can start at step 3 to inspect it without installing anything.

- [Custom Resolution Utility (CRU)](https://www.monitortests.com/forum/Thread-Custom-Resolution-Utility-CRU) to export and apply the EDID.
- [AW EDID Editor](https://www.analogway.com/products/aw-edid-editor) to edit the EDID file.
- [DVFW web tool](https://dvfw.netlify.app/) to inspect and calculate the Dolby Vision payload. No installation or Python required.
- Depending on your Windows player, you may also need [Dolby Vision Extensions](https://apps.microsoft.com/detail/9pltg1lwphlf?gl=US&hl=en-US) and [HEVC Video Extensions](https://apps.microsoft.com/detail/9NMZLZ57R3T7). Installing these alone does not enable Dolby Vision over HDMI.

> [!WARNING]
> An EDID override can cause a black screen or remove display modes. Back up your settings, keep a way to recover the desktop and read [Recovery](docs/recovery.md) and [CRU compatibility notes](docs/setup.md#before-editing) before applying changes.

### 1. Export your EDID

1. Download CRU, extract the ZIP and open `CRU.exe`.
2. Select your active display and export a binary file named `original.bin`.
3. Keep this backup unchanged. It contains your current display settings (including any existing override).

### 2. Find the Dolby Vision block

1. Open a copy of `original.bin` in AW EDID Editor's Advanced Mode.
2. Under **CEA Extension**, find **Vendor-Specific Video** with IEEE OUI **53318** (`0x00D046`).
3. Copy its **Payload (HEX String)**. If the Dolby block is missing, stop; don't copy another display's data.

### 3. Calculate the new payload

1. Open the [DVFW web tool](https://dvfw.netlify.app/), paste your HEX into **VSVDB Input** and click **Decode**.
2. Inspect the complete 128-byte CTA extension containing the Dolby block when available ([how to extract it](docs/setup.md#check-the-complete-cta-extension)).
3. For an eligible V2 payload, click **Advertise LLDV-HDMI (V2)** and then **Copy Output Payload**.

This was the change on my LG C1:

```diff
- 48 03 76 82 5E 6D 95
+ 48 03 77 82 5E 6D 95
```

Only one bit changes: the display now advertises an additional low-latency HDMI mode. Its luminance and color coordinates stay the same.

Use the output for your own display, not this example. **Stop if the tool reports read-only, unchanged output or unresolved layout/checksum warnings.** Don't bypass a blocked CTA edit using just the payload. V1 low-latency editing is experimental and is not the V2 HDMI change ([details](docs/technical.md)).

DVFW only previews the change. It never writes display settings or adds hardware support.

### 4. Apply the edited EDID

1. In AW EDID Editor, replace only the original Dolby payload and save as `modified.bin`.
2. [Compare both files](docs/setup.md#compare-before-importing): only the intended Dolby bit and the CTA checksum should differ, with all other blocks and timings retained.
3. In CRU, select the same display, import `modified.bin`, check all original extensions and modes, then click **OK** to save.
4. Save your work and run CRU's included restart utility. If the display doesn't return after 15 seconds, press F8 **while the utility is active** to temporarily unload all overrides. [Recovery](docs/recovery.md).

### 5. Check the result

Re-export the EDID to confirm the edit and compare with your original setup. Check Windows display settings and player recognition. For a playback test, use a known Dolby Vision clip and look for the TV's own Dolby Vision indication, visible video with natural-looking colors, and working audio. A badge in Windows or a player alone does not prove correct HDMI output.

Restore your previous settings if there is no benefit. See [verification](docs/verification.md) and [detailed setup and checks](docs/setup.md).

## Troubleshooting

- **Dolby Vision still not detected:** check the [Windows mode discussion](https://github.com/balu100/dolby-vision-for-windows/issues/17), [display reports](docs/compatibility.md) and [V1 reports](https://github.com/balu100/dolby-vision-for-windows/issues/45). An EDID edit can change the advertised capability without making the driver or player use it.
- **Dolby Vision popup but black video:** the TV has switched modes, but playback has not succeeded. My tested C1 setup used 3840 × 2160 at 60 Hz with the 4096 × 2160 modes removed; the tests did not isolate which change mattered. DVFW can warn about advertised 4096 × 2160 modes from a full CTA extension but never removes them. Don't remove modes by default. [Test notes](docs/research.md) · [Kodi playback troubleshooting](docs/kodi.md#troubleshooting-kodi).
- **Black screen after a CRU change:** don't keep changing bytes. Follow [Recovery](docs/recovery.md) to restore your display.
- **Still stuck?** [Report your results](https://github.com/balu100/dolby-vision-for-windows/issues/new/choose). Include the display model, GPU, driver and what the TV actually showed. Please omit serial numbers and personal information.

## DVFW tools and documentation

- [Web tool](https://dvfw.netlify.app/): to try it without your own data, click **Load v2 payload sample** and preview the edit. Do not apply a sample to your display.
- [Offline web tool](https://github.com/balu100/dolby-vision-for-windows/archive/refs/heads/main.zip): extract the ZIP and open `web/index.html`. The hosted and local versions may differ.
- [Python command-line alternative and supported payload versions](docs/technical.md).
- [Display compatibility and example payloads](docs/compatibility.md) · [Research](docs/research.md) · [Kodi playback guide](docs/kodi.md).
- [Contributing and tests](CONTRIBUTING.md) · [Changes](CHANGELOG.md) · [Earlier updates](https://github.com/balu100/dolby-vision-for-windows/blob/126ddb4fe21bda0540c0a3ba6a805f05198d4703/README.md#updates).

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
