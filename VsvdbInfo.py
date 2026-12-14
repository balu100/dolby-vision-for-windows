"""Read raw Dolby Vision payloads without applying display overrides."""

import argparse
import json
import re


def parse_payload(text):
    tokens = re.split(r"\s*,\s*|\s+", text.strip())
    if not all(re.fullmatch(r"(?:0x)?(?:[0-9a-f]{2})+", t, re.I) for t in tokens):
        raise ValueError("Expected complete hex bytes, separated by whitespace or commas.")
    data = bytes.fromhex("".join(re.sub("^0x", "", t, flags=re.I) for t in tokens))
    if len(data) > 27 or (data[0] >> 5 == 7 and data[1:5] == bytes.fromhex("0146d000")):
        raise ValueError("Use a raw payload only; open the web tool for CTA data.")
    return data


def nits(code):
    # Inverse ST 2084, normalized from a 12-bit PQ code.
    p = (code / 4095) ** (32 / 2523)
    return 10000 * (max(p - 3424 / 4096, 0) / (2413 / 128 - 2392 / 128 * p)) ** (16384 / 2610)


def inspect(b):
    v = b[0] >> 5
    info = dict(version=v, payload=b.hex(), read_only=None)
    if v > 2:
        return dict(info, read_only="Unknown version")
    if (v == 0 and len(b) < 17) or (v == 1 and len(b) not in (7, 10)) or (v == 2 and len(b) < 7):
        raise ValueError(f"Unexpected V{v} payload length: {len(b)}")
    info.update(yuv422_12bit=bool(b[0] & 1), dm=f"{2 + ((b[0] >> 2) & 7)}.x")
    if v < 2:
        info["supports_2160p60"] = bool(b[0] & 2)
    if v == 0:
        coords = []
        for i in range(1, 13, 3):
            coords.extend([(16*b[i+1] + (b[i] >> 4))/4096, (16*b[i+2] + (b[i] & 15))/4096])
        info.update(dm=f"{b[16] >> 4}.{b[16] & 15}", global_dimming=bool(b[0] & 4),
                    min_pq=16*b[14] + (b[13] >> 4), max_pq=16*b[15] + (b[13] & 15),
                    trailing=b[17:].hex(), read_only="No V0 LL field")
    elif v == 1:
        ll = b[3] & 3
        info.update(global_dimming=bool(b[1] & 1), low_latency_raw=ll, byte_index=3,
                    colorimetry="P3-D65" if b[2] & 1 else "BT.709",
                    min_nits=((b[2] >> 1)/127)**2, max_nits=100 + 50*(b[1] >> 1))
        if len(b) == 10:
            coords = [x/256 for x in b[4:]]
            info["read_only"] = "Long V1: disputed layout"
        else:
            ry = ((b[6] & 7) << 2) | ((b[5] & 1) << 1) | (b[4] & 1)
            coords = [x/256 for x in (160 + (b[6] >> 3), 64 + ry, b[4] >> 1,
                                       128 + (b[5] >> 1), 32 + (b[3] >> 5), 8 + ((b[3] >> 2) & 7))]
            if ll > 1:
                info["read_only"] = "Ambiguous V1 low latency mode"
    else:
        mode = ((b[3] & 1) << 1) | (b[4] & 1)
        info.update(interface=b[2] & 3, byte_index=2, bit2=(b[2] >> 2) & 1,
                    global_dimming=bool(b[1] & 4), backlight_control=bool(b[0] & 2),
                    backlight_min=25*((b[1] & 3)+1), mode_444=mode,
                    min_pq=20*(b[1] >> 3), max_pq=2055 + 65*(b[2] >> 3), trailing=b[7:].hex())
        coords = [x/256 for x in (160 + (b[5] >> 3), 64 + (b[6] >> 3), b[3] >> 1,
                                   128 + (b[4] >> 1), 32 + (b[5] & 7), 8 + (b[6] & 7))]
        if len(b) != 7 or mode == 3:
            info["read_only"] = "Extended V2 or reserved 4:4:4 code"
    if v != 1:
        info.update(min_nits=nits(info["min_pq"]), max_nits=nits(info["max_pq"]))
    info["xy"] = dict(zip("rx ry gx gy bx by wx wy".split(), coords))
    return info


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("payload")
    try:
        print(json.dumps(inspect(parse_payload(parser.parse_args().payload)), indent=2))
    except ValueError as error:
        parser.error(str(error))
