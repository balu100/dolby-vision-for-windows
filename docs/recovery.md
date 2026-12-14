# Recovery before and after an override

Keep this page, the original export and the extracted [CRU utilities](https://www.monitortests.com/forum/Thread-Custom-Resolution-Utility-CRU) accessible offline. Save work before restarting a driver. Do not proceed without a way to see the desktop again.

- **Black after CRU restart:** if the display does not return after 15 seconds, press F8 while the restart utility is active. CRU recovery temporarily unloads overrides; it does not delete them. This is not a general Windows boot hotkey.
- **Only one display affected:** use another working display if needed. In CRU select the exact affected entry. Restore the saved pre-test configuration if it had custom settings, or delete that display's override to return to hardware data. Reboot and check the active resolution and refresh rate.
- **Windows boots without a usable picture:** use [Windows Startup Settings](https://support.microsoft.com/en-us/windows/windows-startup-settings-1af6ec8c-4d4a-4b23-adb7-e76eef0b847f) to reach Safe Mode if needed. CRU's reset-all.exe removes overrides for **all** displays. Use only as a last resort, then reboot. Existing custom timings and other overrides can be lost.
- **Picture returns when Dolby Vision is off:** leave it off during recovery. Restore known-good settings first. Do not keep changing unrelated EDID bytes.

If recovery fails, stop and consult the display or GPU vendor. An override is not a TV firmware update.
