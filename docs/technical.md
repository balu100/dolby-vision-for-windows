# Decoder reference

Indices here are zero-based **payload** offsets. UI byte labels are one-based. A CTA extended block has a tag/length byte, extended tag 01 and Dolby OUI 46 D0 00 before the payload. Maximum payload: 31 - 4 = 27. Version is b[0] >> 5.

| Layout | Interpretation | Policy |
|---|---|---|
| V0 | 12-bit xy including white, PQ packed at offsets 13-15, DM at 16 | Keep bytes beyond 17 opaque |
| V1 short | b[2] bit 0 selects colorimetry. b[3] low two bits are shown raw | Only 00 to 01; 01 unchanged |
| V1 long | Six explicit xy components starting at b[4] | Do not write b[3] |
| V2 | b[2] low bits: 0 LL, 1 LL + LL-HDMI, 2 Standard + LL, 3 all three | OR 1, preserve every other bit |

[edid-decode 1.32](https://github.com/gjasny/v4l-utils/blob/v4l-utils-1.32.0/utils/edid-decode/parse-cta-block.cpp) and [libdisplay-info](https://github.com/CodeLinaro-mirror/yocto-mirrors_gitlab_emersion_libdisplay-info/blob/9f6f48a6ba1c072f8f16f14c72649de6349c069b/cta.c#L2095) read V1 b[3] bit 0. [Amlogic](https://github.com/khadas/common_drivers/blob/4ac75563e67af21a6ded5a292f97484b9f3b5b3e/drivers/media/vout/hdmitx_common/hdmitx_edid_parse.c#L807) reads two bits on short V1 and skips that byte on long V1. Do not infer Windows behavior from these drivers. In particular 92 and 93 are not recommended modes.

V1 targets: minimum ((b[2] >> 1)/127)^2 and maximum 100 + 50*(b[1] >> 1) cd/m^2. V2 PQ codes: 20*(b[1] >> 3) and 2055 + 65*(b[2] >> 3). Apply ST 2084 to code/4095. These are advertised targets, not measurements or MaxCLL. V2 b[2] bit 2 is used for high frame rates in one driver, not established here as universal. The 4:4:4 code combines the low bits of b[3] and b[4]; 3 is reserved.

## CTA scope

The 4096x2160 advisory checks CTA VICs 98-102, 115, 218 and 219 in regular and YCbCr 4:2:0 video blocks, plus HDMI VIC 4 in the HDMI VSDB. See the [edid-decode timing tables](https://github.com/gjasny/v4l-utils/blob/master/utils/edid-decode/parse-cta-block.cpp). It reports advertised modes, not the active HDMI signal. A Dolby block or payload alone cannot reveal these modes. The advisory never changes timings or edit eligibility.

Only one 128-byte extension at a time. This is not a full EDID validator. The tool checks the checksum, data collection boundaries and Dolby block count, reports selected HDMI, HDR, FRL, DSC and video fields, and preserves unrelated bytes. It does not interpret all descriptors, certify timings, negotiate a link or repair a damaged EDID. Output checksum is the two's complement of the sum of bytes 0-126 modulo 256.

## Supported inputs and edits

| Payload | Read | Edit policy |
|---|---|---|
| V0, 17-27 bytes | Known fields and trailing data | No documented toggle |
| V1 short, 7 bytes | Raw LL bits and colorimetry | Experimental LL only for 00/01; 01 stays unchanged |
| V1 long, 10 bytes | Explicit primaries | Read-only: conflicting references |
| V2, 7 bytes | Interface, PQ and primaries | Advertise LLDV-HDMI, except reserved 4:4:4 mode |
| Extended V2 or unknown version | Known prefix or raw bytes | Read-only |

LL means low latency. V1 LL is not the V2 HDMI flag. In the [LG C1 example](research.md), changing `480376825e6d95` to `480377825e6d95` sets the lowest bit of the third payload byte. The advertised target maximum of 774.87 nits and color coordinates remain unchanged.

## Python command line (optional)

Python 3.9+ is sufficient; no additional packages are needed. From the extracted project directory, use your own raw payload (without the CTA header or Dolby identifier). These examples use the LG C1 data:

```console
python VsvdbInfo.py 480376825e6d95
python enable_dolby_vision_hdmi.py 480376825e6d95
```

The first command prints JSON; the second previews a change. Neither writes to the registry.

For short V1, inspect first:

```console
python enable_dolby_vision_hdmi.py --inspect 2618039182697c
```

If you understand the V1 limitations above, use `--experimental-v1` **instead of** `--inspect` to preview a change. Do not treat this as the V2 HDMI flag or a guarantee of Windows recognition. A raw payload has no header, OUI or checksum to verify; use the web tool for full CTA extensions.
