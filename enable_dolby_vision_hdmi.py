"""Print a proposed Dolby capability edit. Never writes a display or EDID."""

import argparse

from VsvdbInfo import inspect, parse_payload


def enable_dolby_vision_hdmi(hex_str: str, *, experimental_v1=False) -> str:
    payload = parse_payload(hex_str)
    report = inspect(payload)
    if report["read_only"]:
        raise ValueError(report["read_only"])
    if report["version"] == 1 and not experimental_v1:
        raise ValueError("V1 is not LLDV-HDMI. Review --inspect before using --experimental-v1.")
    result = bytearray(payload)
    result[report["byte_index"]] |= 1
    return result.hex()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("payload", help="raw VSVDB payload, without CTA header or OUI")
    parser.add_argument("--experimental-v1", action="store_true", help="allow short V1 Low Latency")
    parser.add_argument("--inspect", action="store_true", help="report fields without editing")
    args = parser.parse_args()
    try:
        data = parse_payload(args.payload)
        report = inspect(data)
        if args.inspect:
            for name, value in report.items():
                print(f"{name}: {value}")
            return
        output = enable_dolby_vision_hdmi(data.hex(), experimental_v1=args.experimental_v1)
    except ValueError as error:
        parser.error(str(error))
    mode = "Low Latency (experimental V1)" if report["version"] == 1 else "LLDV-HDMI"
    if output == data.hex():
        print(f"{mode} already advertised. No change: {output}")
    else:
        print(f"{mode}: {data.hex()} -> {output} (byte {report['byte_index'] + 1}, XOR 0x01)")
    print("Capability only. Windows recognition and HDMI output are unverified.")


if __name__ == "__main__":
    main()
