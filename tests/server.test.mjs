import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createApp } from "../server.mjs";

let app;
let base;
before(async () => {
  app = createApp();
  app.listen(0, "127.0.0.1");
  await once(app, "listening");
  base = `http://127.0.0.1:${app.address().port}`;
});
after(() => new Promise((resolve) => app.close(resolve)));

test("serves the booking page and shared stylesheet with useful MIME types", async () => {
  const page = await fetch(base);
  assert.equal(page.status, 200);
  assert.match(page.headers.get("content-type"), /text\/html/);
  const css = await fetch(`${base}/styles.css`);
  assert.equal(css.status, 200);
  assert.match(css.headers.get("content-type"), /text\/css/);
});

test("returns 404 for missing files and private project files", async () => {
  for (const url of [
    "/does-not-exist",
    "/.env",
    "/README.md",
    "/docs/research.md",
    "/%2e%2e%2fpackage.json",
    "/%2e%2e%5cpackage.json",
  ]) {
    assert.equal((await fetch(`${base}${url}`)).status, 404, url);
  }
});

test("rejects malformed paths and POST requests", async () => {
  assert.equal((await fetch(`${base}/%E0%A4%A`)).status, 400);
  const response = await fetch(base, { method: "POST" });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET, HEAD");
});

test("HEAD returns headers without downloading a page body", async () => {
  const response = await fetch(base, { method: "HEAD" });
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "");
});

test("plain preview serves original HTML without development routes", async () => {
  const original = await readFile(
    new URL("../public/index.html", import.meta.url),
    "utf8",
  );
  assert.equal(await (await fetch(base)).text(), original);
  for (const route of ["/__dev/reload.js", "/__dev/events"]) {
    assert.equal((await fetch(`${base}${route}`)).status, 404);
  }
});

test("a symlink cannot expose a file outside the public directory", async () => {
  const directory = await mkdtemp(path.join(tmpdir(), "tutoring-private-"));
  const publicRoot = path.join(directory, "public");
  const privateRoot = path.join(directory, "private");
  await mkdir(publicRoot);
  await mkdir(privateRoot);
  await writeFile(path.join(privateRoot, "notes.txt"), "private project notes");
  await symlink(privateRoot, path.join(publicRoot, "leak"), "junction");
  const isolated = createApp({ publicRoot });
  isolated.listen(0, "127.0.0.1");
  await once(isolated, "listening");
  try {
    assert.equal(
      (
        await fetch(
          `http://127.0.0.1:${isolated.address().port}/leak/notes.txt`,
        )
      ).status,
      404,
    );
  } finally {
    await new Promise((resolve) => isolated.close(resolve));
    await rm(directory, { recursive: true, force: true });
  }
});
