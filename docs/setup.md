# Windows setup

1. Read [recovery](recovery.md). Record the input, firmware, GPU driver, resolution, refresh rate, bit depth, HDR/VRR settings and active signal mode. Keep a working alternative display path. Test the unmodified setup first.
2. Check [Dolby's current monitor requirements](https://dolby.my.site.com/accesssupport/s/article/Dolby-Vision-Monitors---Everything-you-need-to-know). For supported Category 2 monitors check the monitor package via Windows Update and the Dolby Settings device list. Category numbers are **not** VSVDB versions. Do not assign a category to a TV from its HEX.
3. Check [Dolby Vision Extensions](https://www.microsoft.com/en-gb/p/dolby-vision-extensions/9pltg1lwphlf) and, where required by the player, [HEVC Video Extensions](https://apps.microsoft.com/detail/9NMZLZ57R3T7). Codec support alone does not determine the HDMI output.
4. Use [CRU](https://www.monitortests.com/forum/Thread-Custom-Resolution-Utility-CRU) to select the correct active display and export the current EDID. Save an untouched backup outside the working folder. An existing override may mean this export is not the factory EDID.
5. In [AW EDID Editor](https://www.analogway.com/products/aw-edid-editor), open a **copy**. Find the CTA/CEA extension and Vendor-Specific Video block with Dolby OUI 53318 (0x00D046, wire bytes 46 D0 00). If absent, stop. Do not inject a different display's block.
6. Inspect the complete CTA extension in the offline tool when possible. A raw payload has no header, OUI or checksum to verify. Do not bypass a read-only extension by extracting the payload. Resolve warnings first.
7. For an eligible block, compare original and proposed HEX. If unchanged, stop. Replace only the payload in its original location, save a new EDID, reopen and compare **all** blocks. Expect only the intended bit and extension checksum to differ.
8. Only if the risk is acceptable, import the edited copy in CRU for that same display. Verify all original extension blocks and timings survived the import. Use the restart utility included with your CRU version. On failure follow [recovery](recovery.md), not another bit change.
9. Re-export and compare the active data, then [verify](verification.md) using the same mode, player and test clip. Revert if there is no benefit.

Check the current CRU notes on NVIDIA multi-display boot issues and DSC pixel clock limits **before** proceeding. An override may be ignored or affect available modes. Avoid testing if you cannot recover locally.
