import { describe, expect, it } from "vitest";
import enMessages from "../../../messages/en.json";
import {
  MILESTONE_CONFIGS,
  formatMilestoneDateRange,
  formatMilestonesMarkdown,
  formatRichTextToMarkdown,
  sortMilestonesByEndDateDesc,
} from "./index";

describe("milestones domain helpers", () => {
  it("should sort ongoing milestones first and dated milestones newest-first", () => {
    const sorted = sortMilestonesByEndDateDesc(MILESTONE_CONFIGS);

    expect(sorted.map((item) => item.key)).toEqual([
      "ctw",
      "multiplan",
      "pepsico",
      "neurogram",
      "multiplan_jr",
    ]);
  });

  it("should convert <strong> tags to Markdown bold", () => {
    expect(
      formatRichTextToMarkdown(
        "Built <strong>Angular</strong> and <strong>AWS</strong> systems.",
      ),
    ).toBe("Built **Angular** and **AWS** systems.");
  });

  it("should format date ranges with Present when endDate is omitted", () => {
    expect(formatMilestoneDateRange("2026-10-06")).toBe("10/2026 - Present");
    expect(formatMilestoneDateRange("2023-11-01", "2026-10-06")).toBe(
      "11/2023 - 10/2026",
    );
  });

  it("should format all English career milestones into reverse-chronological Markdown", () => {
    const markdown = formatMilestonesMarkdown(enMessages.Milestones);

    expect(markdown).toContain(
      "### Software Engineer — Critical TechWorks (CTW), Portugal (10/2026 - Present)",
    );
    expect(markdown).toContain(
      "### Software Engineer — Multiplan Empreendimentos S.A, RJ (11/2023 - 10/2026)",
    );
    expect(markdown).toContain(
      "### Software Engineer — Latop (PepsiCo) (07/2024 - 09/2025)",
    );
    expect(markdown).toContain(
      "### Software Engineer — Neurogram (04/2024 - 09/2024)",
    );
    expect(markdown).toContain(
      "### Software Engineer Jr — Multiplan Empreendimentos S.A, RJ (02/2022 - 11/2023)",
    );

    expect(markdown).toContain("**Angular**");
    expect(markdown).toContain("**TypeScript**");
    expect(markdown).not.toMatch(/<\/?strong>/i);

    const ctwIndex = markdown.indexOf("Critical TechWorks (CTW)");
    const multiplanIndex = markdown.indexOf(
      "Software Engineer — Multiplan Empreendimentos S.A, RJ",
    );
    const pepsicoIndex = markdown.indexOf("Latop (PepsiCo)");
    const neurogramIndex = markdown.indexOf("Neurogram");
    const multiplanJrIndex = markdown.indexOf("Software Engineer Jr");

    expect(ctwIndex).toBeLessThan(multiplanIndex);
    expect(multiplanIndex).toBeLessThan(pepsicoIndex);
    expect(pepsicoIndex).toBeLessThan(neurogramIndex);
    expect(neurogramIndex).toBeLessThan(multiplanJrIndex);
  });
});
