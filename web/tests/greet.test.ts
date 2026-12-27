import { expect, test } from "bun:test";
import { greet } from "../src/greet";

test("greets a name, or the world", () => {
  expect(greet(" Ada ")).toBe("Hello, Ada!");
  expect(greet(" ")).toBe("Hello, world!");
});
