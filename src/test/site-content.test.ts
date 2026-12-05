import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { site } from "@/config/site";
import { plans } from "@/data/pricing";
import { services } from "@/data/services";

// The service list, mailing address and business-focus statements are business
// rules, not styling: they must stay exactly as confirmed by the owner.
describe("Site business rules", () => {
  it("offers only the four confirmed services", () => {
    expect(services.map((s) => s.title)).toEqual([
      "Brand Identity",
      "Graphic Design",
      "Web Design",
      "Creative Technology",
    ]);
  });

  it("lists the three confirmed monthly plans in USD", () => {
    expect(plans.map((p) => [p.name, p.price])).toEqual([
      ["Starter", 199],
      ["Pro", 599],
      ["Enterprise", 1199],
    ]);
  });

  it("publishes the confirmed mailing address", () => {
    expect(site.address).toBe("425-1 S 3rd Street, Saint Charles, IL 60174");
  });

  it("states the small-business focus and owner-operated structure", () => {
    expect(site.focus.audience).toBe("small businesses");
    expect(site.focus.audienceLine).toContain("small businesses");
    expect(site.focus.ownerLine).toContain("single-member");
    expect(site.focus.ownerLine).toContain("owner");
  });

  it("names Illinois, United States as the governing-law state", () => {
    expect(site.legal.governingState).toBe("Illinois, United States");
  });
});

// The owner asked for the contact number to be taken off the website. The
// literal is assembled from parts here so this test file never contains it.
const PHONE_DASHED = ["639", "2809"].join("-");
const PHONE_PLAIN = ["630", "639", "2809"].join("");

function sourceFiles(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) found.push(...sourceFiles(full));
    else if (/\.(tsx?|jsx?|css|html|md|txt)$/.test(entry)) found.push(full);
  }
  return found;
}

describe("Contact number is not published", () => {
  it("keeps phone fields out of the site config", () => {
    expect(site).not.toHaveProperty("phone");
    expect(site).not.toHaveProperty("phoneHref");
  });

  it("keeps the number out of every source file", () => {
    const srcRoot = join(process.cwd(), "src");
    const hits = sourceFiles(srcRoot)
      .filter((file) => {
        const text = readFileSync(file, "utf8");
        return text.includes(PHONE_DASHED) || text.includes(PHONE_PLAIN);
      })
      .map((file) => file.replace(`${srcRoot}/`, ""));
    expect(hits).toEqual([]);
  });
});
