# What counts as working?

Record independent observations at the same playback timestamp. A positive result in one column is not evidence for the next.

| Observation | Evidence | Does not prove |
|---|---|---|
| Advertised | Exported override and VSVDB fields | Driver accepted the mode |
| Windows recognition | Advanced display, certification label, [Use Dolby Vision mode](https://support.microsoft.com/en-us/windows/hardware/display-graphics/hdr-settings-in-windows) | Actual transmission |
| Player | Stream profile, direct play versus transcoding, app badge | Dynamic metadata used or sent |
| GPU | Active timing, encoding, bit depth, driver output report | Correct signal packing |
| TV | Input diagnostics, picture mode and popup during playback | Correct image |
| Rendering | Visible motion, correct geometry, colors and highlight detail versus controls | Reference accuracy without measurement |

Use a known local clip and HDR10 control. Match fullscreen state, content, signal timing and player. Record both desktop and playback. Compare factory and overridden EDIDs with only the intended change. A TV-native app is a useful reference, not a PC HDMI measurement. If the screen goes black, [recover](recovery.md).

Historical examples: [player](../app.png), [Windows display settings](../displaysettings.png). Neither is a TV output capture.
