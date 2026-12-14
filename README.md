# DVFW | Dolby Vision for Windows

Inspect the Dolby Vision capabilities a display advertises over HDMI. Compare a proposed EDID change byte by byte, then verify what Windows and the TV actually do.

[Setup](docs/setup.md) | [Recovery](docs/recovery.md) | [Display reports](docs/compatibility.md) | [How to verify output](docs/verification.md) | [Technical notes](docs/technical.md)

> [!WARNING]
> An EDID override can cause a black screen or remove refresh rates. It cannot certify hardware, install a decoder or guarantee Dolby Vision output. Read [recovery](docs/recovery.md) before applying changes. Neither tool writes to your display or registry.

## Try it without changing your display

**Browser:** Open [web/index.html](web/index.html) from a local checkout in a browser. Select a sample or paste a raw payload, full Dolby CTA data block or a single 128-byte CTA extension. Use the local file for this branch; [the hosted tool](https://dvfw.netlify.app/) may be older.

**Python 3.9+**, standard library only. Run from the repository root:

```console
python VsvdbInfo.py 480376825e6d95
python enable_dolby_vision_hdmi.py 480376825e6d95
```

The first command reports the advertised characteristics as JSON. The second proposes `48 03 76 82 5e 6d 95` to `48 03 77 82 5e 6d 95`. Only bit 0 of payload byte 3 changes. Never substitute someone else's entire payload or EDID.

| Payload | Read | Edit policy |
|---|---|---|
| V0, 17-27 bytes | Known fields and trailing data | No documented toggle |
| V1 short, 7 bytes | Raw LL bits and colorimetry | Experimental LL only for 00/01; 01 stays unchanged |
| V1 long, 10 bytes | Explicit primaries | Read-only: conflicting references |
| V2, 7 bytes | Interface, PQ and primaries | Advertise LLDV-HDMI, except reserved 4:4:4 mode |
| Extended V2 or unknown version | Known prefix or raw bytes | Read-only |

For short V1, inspect first: `python enable_dolby_vision_hdmi.py --inspect 2618039182697c`. If you understand the [V1 limitations](docs/technical.md), add `--experimental-v1` **instead of** `--inspect` to preview a change. V1 low latency is not the V2 HDMI flag.

## Status

This is a development branch. [Windows mode](https://github.com/balu100/dolby-vision-for-windows/issues/17) and [V1 compatibility](https://github.com/balu100/dolby-vision-for-windows/issues/45) remain under investigation. During [LG C1 HDMI playback](docs/research.md), the TV displayed its own Dolby Vision popup and audio continued, but the picture stayed black. Mode activation succeeded; visible video did not.

[Changes](CHANGELOG.md) | [Run tests or contribute a report](CONTRIBUTING.md) | [Licensing and credits](THIRD_PARTY_NOTICES.md)

Independent community project, not affiliated with Dolby Laboratories, Microsoft or display manufacturers. The MIT grant covers only [explicitly listed files](THIRD_PARTY_NOTICES.md), not historical contributions or third-party assets.

## Acknowledgements

- Special thanks to [dogelition](https://linustechtips.com/topic/1145733-get-dolby-vision-instead-of-hdr10-on-windows-10/?do=findComment&comment=16314256) for the initial guide.
- Thanks to [djnice](https://github.com/balu100/dolby-vision-for-windows/issues/1) for the VSVDB Calc tool.
