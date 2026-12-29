import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLI_BIN = path.resolve(__dirname, "../../dist/index.js");
const REPO_ROOT = path.resolve(__dirname, "../../../..");

test("CLI help prints commands", () => {
  const out = execFileSync(process.execPath, [CLI_BIN, "help"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
  });
  assert.match(out, /GOV UI CLI/);
  assert.match(out, /gov-ui mcp/);
});

test("CLI skill list outputs all 8 gov-* AI skills", () => {
  const out = execFileSync(process.execPath, [CLI_BIN, "skill", "list"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
  });
  assert.match(out, /Gov UI Modular AI Skills \(8\)/);
  assert.match(out, /gov-wcag-aaa/);
  assert.match(out, /gov-decree-30/);
});

test("CLI stdio MCP server answers initialize, tools/list (8 tools), and tool calls", () => {
  const requests = [
    JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }),
    JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "list_themes_and_tokens", arguments: {} },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 4,
      method: "tools/call",
      params: { name: "generate_decree_template", arguments: { docType: "THÔNG BÁO" } },
    }),
  ].join("\n") + "\n";

  const res = spawnSync(process.execPath, [CLI_BIN, "mcp"], {
    cwd: REPO_ROOT,
    input: requests,
    encoding: "utf8",
  });

  assert.equal(res.status, 0);
  const lines = res.stdout.trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(lines.length, 4);
  assert.equal(lines[0].result.serverInfo.name, "gov-ui-mcp");
  assert.equal(lines[1].result.tools.length, 8);
  const themesPayload = JSON.parse(lines[2].result.content[0].text);
  assert.equal(themesPayload.themes.length, 5);
  const decreePayload = JSON.parse(lines[3].result.content[0].text);
  assert.equal(decreePayload.doc.docType, "THÔNG BÁO");
});
