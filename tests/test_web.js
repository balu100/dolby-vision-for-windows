const fs = require("node:fs");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");
const { cases, invalid } = require("./cases.json");

// Run the shipped script, including render functions, with a tiny DOM adapter.
const html = fs.readFileSync("web/index.html", "utf8");
const element = () => ({ style: {}, appendChild() {}, addEventListener() {}, setAttribute() {} });
const document = {
  createElement: element, querySelectorAll: () => [],
  getElementById(id) {
    assert.ok(html.includes('id="' + id + '"'));
    return element();
  }
};
let pending;
const context = vm.createContext({ document, window: {
  clearTimeout(id) { if (pending === id) pending = undefined; }
} });
vm.runInContext(html.split("<script>")[1].split("</script>")[0], context);
const { decodeDolbyVsvdb: decode, buildEnabledOutput: edit } = context;
const samples = vm.runInContext("samples", context);
pending = 42;
vm.runInContext("autoDecodeTimer = 42; sourceInput.value = samples['v2-payload']; decodeCurrentInput(); runVersionAction()", context);
assert.equal(pending, undefined, "manual decode must cancel deferred decode");
assert.equal(vm.runInContext("state.actionResult.outputPayloadHex", context), "480377825e6d95");
assert.equal(Object.keys(samples).length, 9);
for (const [name, data] of Object.entries(samples)) {
  const x = decode(data);
  context.renderDecoded(x);
  assert.ok(name.includes("v" + x.version));
  if (x.cta) assert.ok(x.cta.checksumOk);
  assert.equal(x.canRunAction, x.version !== 0);
  if (!x.canRunAction) continue;
  const output = edit(x);
  context.renderActionResult(x, output);
  if (x.cta) {
    const after = decode(output.outputCtaExtensionHex);
    assert.ok(after.cta.checksumOk);
    assert.equal(after.payloadHex, output.outputPayloadHex);
    for (let i = 0; i < 127; i++) {
      if (i !== x.ctaDolbyPayloadStart + (x.version === 1 ? 3 : 2))
        assert.equal(after.cta.bytes[i], x.cta.bytes[i]);
    }
  }
}

for (const [data, expected] of cases) {
  const x = decode(data);
  if (expected === null) assert.throws(() => edit(x));
  else {
    assert.equal(edit(x).outputPayloadHex, expected);
    assert.ok(edit(decode(expected)).alreadyEnabled);
  }
  const py = JSON.parse(execFileSync("python", ["-B", "VsvdbInfo.py", data]));
  assert.equal(py.version, x.version);
  for (const [key, value] of Object.entries(py.xy || {})) assert.equal(x[key], value);
  if (py.max_nits !== undefined) {
    assert.ok(Math.abs(py.max_nits - x.targetMaxLuminance) < 1e-6);
    assert.ok(Math.abs(py.min_nits - x.targetMinLuminance) < 1e-6);
  }
}
for (const data of [...invalid, "eb0147d000480376825e6d95", "ea0146d000480376825e6d95"])
  assert.throws(() => decode(data), data);

function extension(blocks, offset = 4 + blocks.length / 2) {
  const bytes = Buffer.alloc(128);
  bytes.set([2, 3, offset, 128]);
  bytes.set(Buffer.from(blocks, "hex"), 4);
  bytes[127] = -bytes.reduce((a, b) => a + b);
  return bytes.toString("hex");
}
const block = samples["v2-full"];
for (const vic of [98, 99, 100, 101, 102, 115, 218, 219]) {
  for (const header of ["41", "e20e"]) {
    const video = header + vic.toString(16);
    const data = extension(video + block);
    const x = decode(data);
    assert.ok(x.cta.dci4kSources?.includes("CTA VIC " + vic), data);
    assert.ok(x.canRunAction);
    assert.equal(edit(x).outputCtaExtensionHex, extension(video + "eb0146d000480377825e6d95"));
  }
}
for (const data of ["6b030c001000000020002004", "6f030c0010000000e001020304002004"]) {
  assert.deepEqual([...decode(extension(data)).cta.dci4kSources], ["HDMI VIC 4"]);
}
for (const data of ["45616772d9dc", "4104", "e20f62", "6b030c001000000020000104",
                    "6b030c001000000020004004", "6b030c001000000000002004"]) {
  assert.equal(decode(extension(data)).cta.dci4kSources.length, 0, data);
}
for (const data of [samples["cta-extension-v2"].slice(0, -2) + "00",
                    extension(block.repeat(2)), extension(block + "5f"),
                    extension(block, 128), extension("4101"), extension(block + "e20146"),
                    extension(block + "62030c"), extension(block + "40")]) {
  assert.throws(() => edit(decode(data)));
}
assert.equal(context.parseCtaVideoDataBlock([193])[0].vic, 193);
assert.equal(decode(extension("e20f014161")).cta.blocks[0].supportedVics[0], 97);
assert.equal(context.parseCtaVideoDataBlock([129])[0].native, true);
assert.match(context.parseHdrStaticMetadataBlock([4,1,0,0,0]).summary.join(" "), /not specified/);
const forum = decode(extension("ed79000001788050020000804501")).cta.blocks[0];
assert.equal(forum.type, "HDMI Forum SCDB");
assert.match(forum.summary.join(" "), /DSC 1.2: yes/);
for (let i = 0; i < 256; i++) {
  const b = i.toString(16).padStart(2, "0");
  const x = decode("4803" + b + "825e6d95");
  assert.equal(decode(edit(x).outputPayloadHex).bytes[2], i | 1);
  assert.equal(decode("261803" + b + "82697c").canRunAction, (i & 3) < 2);
}
console.log("Web samples, CTA guards, byte masks and Python parity passed.");
