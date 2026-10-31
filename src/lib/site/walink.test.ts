import { describe, expect, it } from "vitest";
import { waLink } from "./tipos";
describe("waLink", () => {
  it("adds 55 to a Brazilian number saved without it", () => expect(waLink("11981004487")).toContain("phone=5511981004487"));
  it("keeps a number that already has 55", () => expect(waLink("5511969158729")).toContain("phone=5511969158729"));
});
