import json
from pathlib import Path
import unittest

from VsvdbInfo import parse_payload, inspect
from enable_dolby_vision_hdmi import enable_dolby_vision_hdmi as edit


class ParserTests(unittest.TestCase):
    def test_shared(self):
        fixtures = json.loads(Path(__file__).with_name("cases.json").read_text())
        for data, expected in fixtures["cases"]:
            with self.subTest(payload=data):
                info = inspect(parse_payload(data))
                if expected is None:
                    self.assertTrue(info["read_only"])
                    with self.assertRaises(ValueError):
                        edit(data, experimental_v1=True)
                else:
                    self.assertEqual(edit(data, experimental_v1=True), expected)
                    self.assertEqual(edit(expected, experimental_v1=True), expected)
        for data in fixtures["invalid"]:
            with self.subTest(payload=data), self.assertRaises(ValueError):
                inspect(parse_payload(data))

    def test_v1_requires_opt_in(self):
        with self.assertRaises(ValueError):
            edit("2618029082697c")

    def test_reference(self):
        info = inspect(parse_payload("480376825e6d95"))
        self.assertAlmostEqual(info["max_nits"], 774.868978, places=5)
        self.assertEqual(info["xy"]["rx"], 0.67578125)
        self.assertEqual(info["bit2"], 1)
        self.assertEqual(inspect(parse_payload("2618039182697c"))["max_nits"], 700)

    def test_all_interface_bytes(self):
        for byte in range(256):
            data = f"4803{byte:02x}825e6d95"
            self.assertEqual(edit(data), f"4803{byte | 1:02x}825e6d95")
