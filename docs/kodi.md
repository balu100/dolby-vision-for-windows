# Dolby Vision playback in Kodi

This is one tested playback route within [DVFW](../README.md), not a requirement for using the DVFW tools or a system-wide Windows solution.

On December 27, 2026, an LG C1 connected over HDMI to a Windows 11 PC with an RTX 4070 Ti displayed visible Dolby Vision Profile 5 video at 3840 × 2160, 60 Hz with normal-looking colors and sound. The TV showed its own Dolby Vision popup and Glasshouse reported Dolby Vision. See the [full test setup and Kodi logs](research.md).

## Requirements

The tested player was [Kodi 22 DV Test Build 4 by dane-9](https://github.com/dane-9/xbmc-windows-dv/releases/tag/dv-test-build-4), an unofficial community build intended to support TV-led Dolby Vision on Windows.

The build's release notes specify:

- A TV that supports TV-led Dolby Vision.
- An NVIDIA GPU and driver 551.23 or newer. Connect HDMI from the NVIDIA GPU to the TV or AVR; a DisplayPort-to-HDMI adapter is not supported.
- Kodi's refresh-rate adjustment must not be Off. Windows HDR can be on or off; see the settings below.

## Try it without changing your EDID

1. Visit the [Kodi release page](https://github.com/dane-9/xbmc-windows-dv/releases/tag/dv-test-build-4), then under **Assets** download `Kodi-DV-TB4-Portable.zip`. Right-click the ZIP, choose **Extract All**, then run `Start Kodi (portable).cmd`.
   
   The portable build keeps its own settings and library separate. The Setup EXE replaces an installed Kodi; don't use it just to try Dolby Vision.

2. Go to **Settings → System Information → Video** to check the detected HDR formats.
3. Go to **Settings → Player → Videos**, set the settings level to **Advanced** and enable **Send Dolby Vision to the display**.
4. Make sure **Adjust display refresh rate** is not Off. If Windows HDR is on, also enable **Adjust display HDR mode** under **Settings → System → Display**.
5. Play a known local Dolby Vision clip. Profile 5 was used in the test.

Look for the TV's own Dolby Vision popup or picture mode, visible moving video with natural-looking colors and working audio. A Windows or player badge alone is not proof of correct playback. If it works, no EDID changes are needed.

## Troubleshooting Kodi

**The Dolby Vision output option is missing.** First verify that you are using the right test build with Advanced settings, a compatible TV, the required driver, and direct HDMI from the NVIDIA GPU. On my LG C1 the option was absent until the V2 payload changed from `76` to `77`. Check [your own display's EDID using DVFW](../README.md#setup-guide); this edit is not necessary or sufficient for all displays.

**Dolby Vision popup but black video with sound.** Try 3840 × 2160 at 60 Hz if your display supports it, check the refresh-rate and HDR settings above and, if NVIDIA RTX Super Resolution is already enabled at a fixed quality level (1–4), set it to Auto, as suggested in the [build's release notes](https://github.com/dane-9/xbmc-windows-dv/releases/tag/dv-test-build-4).

In the successful LG C1 run, the 4096 × 2160 modes had been removed in CRU. However, both of the last two test logs omit those modes, and the refresh rate differed (120 Hz in the preceding log at startup, 60 Hz in the successful run). The tests did not establish the sole cause, so removing modes should not be a default step. See [research notes](research.md). Keep a backup before experimenting; DVFW never removes timings.

**Black screen after a CRU change.** Follow [Recovery](recovery.md), not another byte or timing change.

**Report an issue.** Include GPU and driver, display and AVR if used, Dolby Vision profile and frame rate, Kodi settings, active output mode, and what the TV actually showed. The portable build's `kodi.log` is under `portable_data`. See the [verification guide](verification.md); omit personal data and display serial numbers from public reports.
