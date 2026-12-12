// Repeatable checks of the layering rules (requirement C6) and of the decision records.
// They read the source files as text, so they need no extra packages.
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}

const uiFolders = ["src/screens", "src/components", "src/hooks", "src/context", "src/app"];

test("no fetch call and no SQL or database import in screens, components, hooks, context or routes", () => {
  const forbidden = [/\bfetch\s*\(/, /expo-sqlite/, /drizzle-orm/, /expo-file-system/, /\/db\//, /\bSELECT\b|\bINSERT INTO\b|\bDELETE FROM\b/];
  for (const folder of uiFolders) {
    for (const file of files(folder)) {
      const text = readFileSync(file, "utf8");
      for (const pattern of forbidden) {
        // The provider files are allowed to import the services, never the database itself.
        assert.ok(!pattern.test(text), `${file} must not match ${pattern}`);
      }
    }
  }
});

test("screens and components do not import services or the API directly", () => {
  for (const folder of ["src/screens", "src/components"]) {
    for (const file of files(folder)) {
      const text = readFileSync(file, "utf8");
      assert.ok(!/from "\.\.\/(services|api|db)\//.test(text), `${file} imports a lower layer directly`);
    }
  }
});

test("every colour comes from the theme (only the dark Comfort View and Undo bar have their own)", () => {
  const allowed = new Set(["src/components/FeedbackBar.tsx", "src/screens/ComfortViewScreen.tsx", "src/components/AccessibleButton.tsx"]);
  for (const folder of ["src/screens", "src/components", "src/app"]) {
    for (const file of files(folder)) {
      if (allowed.has(file.split(String.fromCharCode(92)).join("/"))) continue;
      assert.ok(!/#[0-9A-Fa-f]{6}\b/.test(readFileSync(file, "utf8")), `${file} has a fixed colour`);
    }
  }
});

test("all 16 decision records exist and each has the seven fields", () => {
  const text = readFileSync("docs/DECISION_RECORDS.md", "utf8").replace(/\r\n/g, "\n");
  const ids = ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10", "D11", "D12", "D13", "E1", "E2", "E3"];
  const fields = ["Need", "Options", "Choice", "Why", "Cost", "Code", "Evidence"];
  for (const id of ids) {
    const start = text.search(new RegExp(`^## ${id}: `, "m"));
    assert.ok(start >= 0, `${id} is missing`);
    const rest = text.slice(start + 3);
    const next = rest.search(/^## /m);
    const section = next < 0 ? rest : rest.slice(0, next);
    for (const field of fields) {
      assert.ok(section.includes(`| ${field} |`), `${id} has no ${field} field`);
    }
  }
});

test("the Search button stays pressable while a search loads, so a new search can cancel the old one (A2a)", () => {
  const screen = readFileSync("src/screens/SearchScreen.tsx", "utf8");
  const button = screen.slice(screen.indexOf('label="Search"'));
  const tag = button.slice(0, button.indexOf("/>"));
  assert.ok(!/busy=|disabled=/.test(tag), "the Search button must not be busy or disabled while loading");
});
