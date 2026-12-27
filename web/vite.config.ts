import { readFile, writeFile } from "node:fs/promises";
import { defineConfig, type Plugin } from "vite";

/** Saves the built page as XHTML too, and mends what Vite writes that XML forbids. */
function xhtml(): Plugin {
  return {
    name: "xhtml",
    apply: "build",
    async closeBundle() {
      const page = await readFile("dist/index.html", "utf8");
      const xml = page
        .replace("<!doctype html>", "<!DOCTYPE html>")
        .replaceAll(/ crossorigin(?=[ >])/g, ' crossorigin=""')
        .replaceAll(/<(link|meta)\b([^>]*[^>/])>/g, "<$1$2 />");
      await writeFile("dist/index.xhtml", xml);
    },
  };
}

// Relative addresses, so that the built pages work in any folder of a server.
export default defineConfig({ base: "./", plugins: [xhtml()] });
