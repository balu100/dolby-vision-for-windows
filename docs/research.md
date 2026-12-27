# Windows HDMI research log

## LG C1 (OLED55C19LA)

### Successful playback: December 27, 2026

The maintainer saw the TV's own Dolby Vision popup, moving video with visually correct colors and normal audio. Glasshouse also reported Dolby Vision. This was a playback test, not a color measurement or an HDMI packet capture.

| Component | Successful run |
|---|---|
| PC and display | Windows 11, NVIDIA GeForce RTX 4070 Ti, LG C1 over HDMI |
| Player | [dane-9's unofficial Kodi 22 DV Test Build 4](https://github.com/dane-9/xbmc-windows-dv/releases/tag/dv-test-build-4), portable, [source revision aced1f308b](https://github.com/dane-9/xbmc/tree/aced1f308b) |
| Video | Dolby Vision Profile 5, 3840x2160, 60 fps |
| V2 payload | `48 03 76 82 5E 6D 95` to `48 03 77 82 5E 6D 95` |
| CRU | Removed 4096x2160 modes, retained 3840x2160 |
| Playback | Kodi switched to RGB 8 bpc for the Dolby Vision tunnel, exited VRR and entered Dolby Vision at 3840x2160 60 Hz |

Selected Kodi log lines:

```text
Dolby Vision output: entered at 3840x2160 60.000 Hz.
Dolby Vision tunnel summary: 933 renders packed, 0 not packed.
```

### What changed

**Kodi option:** On this PC, "Send Dolby Vision to the display" was absent with the factory VSVDB and appeared after the `76` to `77` edit. This does not establish a universal requirement for TV-led playback.

**Black screen:** The maintainer identified removal of the 4096x2160 modes as the last EDID change before success. Both of the last two Kodi logs omit those modes, but only the second run confirmed visible playback. The desktop was configured for 120 Hz and 10 bpc according to the maintainer. Kodi logged 120 Hz at startup in the preceding run and 60 Hz in the successful run. The effect of removing the modes was not isolated from the refresh-rate change.

Keep a backup and review [recovery](recovery.md) before experimenting. Do not remove display modes just because they appear in this report.

### Earlier black-screen tests

With [Test Build 3](https://github.com/dane-9/xbmc-windows-dv/releases/tag/dv-test-build-3), the LG C1 displayed its own Dolby Vision popup, not just a player badge. Audio continued while the picture stayed black. With Dolby Vision disabled the maintainer reported visible HDR video. An earlier Test Build 4 run also produced a popup and audio without a visible picture.

Glasshouse reported Dolby Vision Game, low latency, 3072x2160 at 120 Hz on HDMI 2. Earlier desktop snapshots showed 3840x2160 120 Hz RGB 10-bit HDR10 with EOTF 2 both before and after a V2 override. These are separate observations, not synchronized HDMI captures. The TV response and audible playback do not establish valid video transport or correct rendering.

"TV-led" describes the Kodi build's intended output. The Glasshouse low-latency label alone does not identify the Dolby Vision transport used during this test. The popup does not establish that the EDID override alone triggered the mode switch.

The reported width could reflect signal packing, timing or diagnostic interpretation. The VSVDB 4:4:4 code is separate from ordinary HDMI RGB support. Neither observation establishes the cause. The proposed 76 to 77 edit preserves bit 2, the PQ target (2965, about 774.87 cd/m^2) and all primaries.

## Open investigations

- [Windows toggle](https://github.com/balu100/dolby-vision-for-windows/issues/17): record monitor package, OS build, Dolby Settings detection, extensions and active signal, not just the checkbox.
- [LG C8](https://github.com/balu100/dolby-vision-for-windows/issues/41): short V1 already advertises LL. No evidence that toggling colorimetry or converting it to V2 fixes recognition.
- [Refresh loss](https://github.com/balu100/dolby-vision-for-windows/issues/49): compare complete exports, DSC, GPU limits, port and refresh before attributing changes to Dolby.
- Compare [Windows TV-led experiments](https://github.com/dane-9/xbmc-windows-dv/releases) and [Linux TV-led experiments](https://github.com/hadesdevls/LibreELEC-Hades) separately from the Windows low-latency path. Record driver, output encoding, cadence and receiver evidence.

Use the [verification protocol](verification.md). No public raw EDID dumps or photos with identifiable account information are needed.
