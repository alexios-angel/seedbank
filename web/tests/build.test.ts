import { DOMParser } from "@xmldom/xmldom";
import { expect, test } from "bun:test";

test("the built page is well-formed XML, with its style and script", async () => {
  const text = await Bun.file("dist/index.xhtml").text();
  const strict = new DOMParser({
    onError: (_level, message) => {
      throw new Error(message);
    },
  });
  const page = strict.parseFromString(text, "application/xhtml+xml");
  expect(page.documentElement?.namespaceURI).toBe("http://www.w3.org/1999/xhtml");
  expect(text).toMatch(/href="\.\/assets\/[^"]+\.css"/);
  expect(text).toMatch(/src="\.\/assets\/[^"]+\.js"/);
});
