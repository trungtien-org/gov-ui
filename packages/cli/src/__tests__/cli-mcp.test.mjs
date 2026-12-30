import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import os from "node:os";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const registry = JSON.parse(readFileSync(new URL("../../../../apps/web/public/r/registry.json", import.meta.url), "utf8"));
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_BIN = path.resolve(__dirname, "../../dist/index.js");
const TMP_DIR = os.tmpdir();

test("CLI help prints commands and @trungtien-org/gov-ui-cli v2.3.1", () => {
  const out = execFileSync(process.execPath, [CLI_BIN, "help"], {
    cwd: TMP_DIR,
    encoding: "utf8",
  });
  assert.match(out, /@trungtien-org\/gov-ui-cli v2\.3\.1/);
  assert.match(out, /gov-ui mcp/);
});

test("CLI list runs standalone from /tmp and returns all registry items", () => {
  const out = execFileSync(process.execPath, [CLI_BIN, "list"], {
    cwd: TMP_DIR,
    encoding: "utf8",
  });
  assert.ok(out.includes(`Gov UI Registry (${registry.items.length} items)`));
  assert.match(out, /appointment-booking/);
  assert.match(out, /official-document-viewer/);
  assert.match(out, /phase-banner/);
  assert.match(out, /step-by-step/);
  assert.match(out, /segmented-control/);
  assert.match(out, /number-stepper/);
  assert.match(out, /copy-field/);
  assert.match(out, /split-pane/);
  assert.match(out, /description-list/);
  assert.match(out, /file-attachment/);
  assert.match(out, /filter-chip-bar/);
  assert.match(out, /gov-provider/);
});

test("CLI skill list runs standalone from /tmp and outputs all 8 gov-* AI skills", () => {
  const out = execFileSync(process.execPath, [CLI_BIN, "skill", "list"], {
    cwd: TMP_DIR,
    encoding: "utf8",
  });
  assert.match(out, /Gov UI Modular AI Skills \(8\)/);
  assert.match(out, /gov-wcag-aaa/);
  assert.match(out, /gov-decree-30/);
});

test("CLI stdio MCP server runs standalone from /tmp with the registry, 8 skills, and example-only decree template", () => {
  const requests = [
    JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
    JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "list_components", arguments: {} },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "list_skills", arguments: {} },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "generate_decree_template", arguments: { docType: "THÔNG BÁO" } },
    }),
  ].join("\n") + "\n";

  const res = spawnSync(process.execPath, [CLI_BIN, "mcp"], {
    cwd: TMP_DIR,
    input: requests,
    encoding: "utf8",
  });

  assert.equal(res.status, 0);
  const lines = res.stdout.trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(lines.length, 5);
  assert.equal(lines[0].result.serverInfo.name, "gov-ui-mcp");
  assert.equal(lines[0].result.serverInfo.version, "2.3.1");
  assert.equal(lines[1].result.tools.length, 8);
  const componentsPayload = JSON.parse(lines[2].result.content[0].text);
  assert.equal(componentsPayload.count, registry.items.length);
  const skillsPayload = JSON.parse(lines[3].result.content[0].text);
  assert.equal(skillsPayload.count, 8);
  const decreePayload = JSON.parse(lines[4].result.content[0].text);
  assert.equal(decreePayload.doc.docType, "THÔNG BÁO");
  assert.match(decreePayload.doc.issuingAgency, /MINH HỌA/i);
});
