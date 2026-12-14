# Windows HDMI research log

## LG C1 (OLED55C19LA)

The maintainer observed a 3840x2160 120 Hz RGB 10-bit HDR10 input with EOTF 2 in desktop snapshots both before and after a V2 override. Later playback experiments produced a TV Dolby Vision popup and Glasshouse reported Dolby Vision Game, low latency, 3072x2160 at 120 Hz, **with a black picture**. These were separate observations, not synchronized HDMI captures. No successful native output is claimed.

The reported width could reflect signal packing, timing or diagnostic interpretation. The VSVDB 4:4:4 code is separate from ordinary HDMI RGB support. Neither observation establishes the cause. The proposed 76 to 77 edit preserves bit 2, the PQ target (2965, about 774.87 cd/m^2) and all primaries.

## Open investigations

- [Windows toggle](https://github.com/balu100/dolby-vision-for-windows/issues/17): record monitor package, OS build, Dolby Settings detection, extensions and active signal, not just the checkbox.
- [LG C8](https://github.com/balu100/dolby-vision-for-windows/issues/41): short V1 already advertises LL. No evidence that toggling colorimetry or converting it to V2 fixes recognition.
- [Refresh loss](https://github.com/balu100/dolby-vision-for-windows/issues/49): compare complete exports, DSC, GPU limits, port and refresh before attributing changes to Dolby.
- Compare [Windows TV-led experiments](https://github.com/dane-9/xbmc-windows-dv/releases) and [Linux TV-led experiments](https://github.com/hadesdevls/LibreELEC-Hades) separately from the Windows low-latency path. Record driver, output encoding, cadence and receiver evidence. Neither reference proves this PC works.

Use the [verification protocol](verification.md). No public raw EDID dumps or photos with identifiable account information are needed.
