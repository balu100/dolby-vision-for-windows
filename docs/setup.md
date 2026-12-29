# EDID setup and checks

If your aim is movie playback, [try the Kodi build first](../README.md#1-try-dolby-vision-in-kodi-first). This page expands the [EDID steps in the main guide](../README.md#2-if-the-dolby-vision-option-is-missing-check-your-displays-edid). Do not apply an override just because you can calculate one.

## Before editing

- Read [Recovery](recovery.md), keep a usable alternative display path, and save your work before any driver restart. Keep the backup and CRU utilities locally, not only on a website.
- Record the input, firmware, GPU driver, resolution, refresh rate, bit depth, HDR/VRR settings, and active signal mode. Test the original setup first.
- Check the [current CRU notes](https://www.monitortests.com/forum/Thread-Custom-Resolution-Utility-CRU) on NVIDIA multi-display boot hangs and DSC pixel clock limits. An override may be ignored or affect available modes. If you cannot recover locally, don't proceed.
- Some Windows players need [Dolby Vision Extensions](https://www.microsoft.com/en-gb/p/dolby-vision-extensions/9pltg1lwphlf) and [HEVC Video Extensions](https://apps.microsoft.com/detail/9NMZLZ57R3T7); these are not listed as requirements for the [tested Kodi build](https://github.com/dane-9/xbmc-windows-dv/releases/tag/dv-test-build-4). Codec support alone does not determine the HDMI output.

## Export and locate the Dolby block

1. Download CRU from its [author's page](https://www.monitortests.com/forum/Thread-Custom-Resolution-Utility-CRU), extract the ZIP and open `CRU.exe`.
2. Select the connected display from the drop-down list. In CRU, `(active)` marks a recognized connected display; an asterisk means an override has been saved. Export the current EDID as a binary file named `original.bin`. It may already include an override, so do not assume it is the factory EDID.
3. Save an untouched backup outside the working folder. Open a copy in [AW EDID Editor](https://www.analogway.com/products/aw-edid-editor) (Advanced Mode).
4. In the CEA/CTA extension, find the Vendor-Specific Video block with IEEE OUI 53318 (hex `0x00D046`, stored as `46 D0 00`). Copy the **Payload (HEX String)**. If there is no Dolby block, or you cannot identify a unique block for your display, stop. Do not inject a block from another display.

## Check the complete CTA extension

The [DVFW web tool](https://dvfw.netlify.app/) accepts hexadecimal text, not an entire binary file. A payload is the small Dolby-specific portion; a CTA extension is a 128-byte part of the EDID containing display capabilities, related blocks and a checksum. The tool can check more of the data when you give it the whole extension. It is not a full EDID validator.

If AW EDID Editor provides the whole relevant extension, copy that into the tool. Otherwise, you can extract the CTA blocks from the exported file with this optional, read-only Windows PowerShell command:

1. In File Explorer, open the folder containing `original.bin`.
2. Type `powershell` in the address bar and press Enter.
3. Paste and run:

```powershell
$edid = [IO.File]::ReadAllBytes((Resolve-Path '.\original.bin').Path)
if ($edid.Length -lt 128 -or ($edid.Length % 128) -ne 0) {
    throw 'Expected a binary EDID made of complete 128-byte blocks.'
}
for ($offset = 128; $offset -lt $edid.Length; $offset += 128) {
    if ($edid[$offset] -eq 0x02) {
        "CTA extension at file offset $offset (decimal):"
        [BitConverter]::ToString($edid, $offset, 128).Replace('-', ' ')
    }
}
```

This prints the HEX for each CTA extension and its position in the file; it does not change any files or settings. Copy only one 128-byte HEX line at a time (not its heading), paste into **VSVDB Input**, and click **Decode**. If multiple extensions are present, inspect them separately. Identify the single Dolby block that matches the payload from the editor.

Check that the tool recognizes the expected payload and its CTA extension. If there are multiple Dolby blocks, if the layout/checksum is invalid, or if you cannot match the block, stop. Do not use only the raw payload to bypass a read-only CTA result.

The 4096x2160 advisory indicates advertised video modes; it is informational, not an edit or a measurement of the actual signal. Other warnings may be structural. Resolve them before applying any edit.

## Preview and save an edited copy

Use the version of the web tool in the repository when you need to match its parser and documented policy (see [offline instructions](../README.md#dvfw-tools-and-documentation)). The normal V2 path is **Decode → Advertise LLDV-HDMI (V2) → Copy Output Payload**.

- If the output is unchanged, there is nothing to apply.
- If the action is disabled, stop. Do not force a V2 edit on a V1 or unknown block. Short V1 has a separate experimental low-latency operation; see the [supported layouts and limits](technical.md).
- For a permitted change, compare the input and proposed payload. Expect one bit to change; the tool does not automatically write the display or edit any other capability.
- In AW EDID Editor, replace only the Dolby payload in its original block and save as `modified.bin`. Do not replace the entire EDID with a payload or CTA extension.

## Compare before importing

Reopen the original and modified files in AW EDID Editor. Verify that every original block and timing survived, and that the only intended capability change is in the Dolby payload.

A read-only binary comparison is another useful check. In the same PowerShell window or a Command Prompt, run:

```console
fc.exe /b original.bin modified.bin
```

For the one-bit DVFW edit, expect exactly two changed byte positions: the intended payload byte and its CTA extension checksum (the last byte of that extension). The compared payload bytes should match the tool's input/output. If you extracted a full CTA extension, you can also extract it from the modified file using the previous command with the filename changed and compare it with **Output CTA Extension**. The entire files should have the same size, with no other changes.

`fc.exe` reports a difference exit code of 1 when files differ, which is expected for an actual edit. If the file sizes differ, the offsets/values are not the expected ones, or unrelated bytes have changed, **do not import**.

## Apply and verify

1. In CRU, select the same display and import `modified.bin`. Verify that the original extension blocks and timings survived the import. Click **OK** to save.
2. Save open work and use the restart utility included with your CRU version. If the display does not return after 15 seconds, press F8 while that utility is active to temporarily unload all overrides, then follow [Recovery](recovery.md). This is not a general Windows boot hotkey.
3. Re-export the active data to a new file and check that the intended capability is present and the other original settings remain. If the override was not accepted, restore the original settings rather than trying unrelated bit changes.
4. Test with the same player, display mode and clip. Follow the [verification guide](verification.md); Windows recognition alone is not proof of correct HDMI playback.
5. If there is no benefit or another problem appears, restore your original settings.

DVFW edits the advertised capabilities only. It does not update TV firmware, force the driver to accept a mode, or certify color accuracy.
