import { fireEvent, render, screen, within } from "@testing-library/react";
import { createTranslator } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import brMessages from "../../../../messages/br.json";
import enMessages from "../../../../messages/en.json";
import { SETUP_CATEGORIES, SETUP_ITEMS } from "../constants/setup";
import { SetupLabels } from "../models/setup";
import {
  parseSetupItemMessages,
  resolveSetupGroups,
} from "../utils/setupFilters";
import { SetupExplorer } from "./SetupExplorer";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    className,
  }: {
    src: string;
    alt: string;
    className?: string;
    // eslint-disable-next-line @next/next/no-img-element
  }) => <img src={src} alt={alt} className={className} />,
}));

const buildExplorerProps = (locale: "en" | "br" = "en") => {
  const messages = locale === "en" ? enMessages : brMessages;
  const t = createTranslator({
    locale,
    messages,
    namespace: "SetupPage",
  });

  const groups = resolveSetupGroups({
    items: SETUP_ITEMS,
    categories: SETUP_CATEGORIES,
    itemMessages: parseSetupItemMessages(messages.SetupPage.items),
    getCategoryTitle: (category) => t(`categories.${category}.title`),
    getSubgroupTitle: (subgroup) => t(`subgroups.${subgroup}`),
    getSpecsLabel: (count) => t("view_specs", { count }),
    getOpenLinkAriaLabel: (name) => t("open_link_aria", { name }),
  });

  const labels: SetupLabels = {
    filterAriaLabel: t("filter_aria_label"),
    allFilterLabel: t("filters.all"),
    filterLabels: {
      hardware: t("filters.hardware"),
      apps: t("filters.apps"),
      ai: t("filters.ai"),
      workflow: t("filters.workflow"),
    },
    usageLabel: t("usage_label"),
    whyLabel: t("why_label"),
    emptyStateLabel: t("empty_state"),
  };

  return { groups, labels };
};

describe("SetupExplorer", () => {
  it("keeps all categories and notes in initial DOM while defaulting active filter to Hardware", () => {
    const props = buildExplorerProps("en");
    const { container } = render(<SetupExplorer {...props} />);

    const filterGroup = screen.getByRole("group", {
      name: enMessages.SetupPage.filter_aria_label,
    });
    const filterButtons = within(filterGroup).getAllByRole("button");

    expect(filterButtons.map((button) => button.textContent)).toEqual([
      "Hardware",
      "Apps",
      "AI",
      "OS & Terminal",
      "All",
    ]);
    expect(filterButtons[0]).toHaveAttribute("aria-pressed", "true");
    expect(filterButtons[4]).toHaveAttribute("aria-pressed", "false");

    const hardwareSection = container.querySelector("#setup-category-hardware");
    const appsSection = container.querySelector("#setup-category-apps");
    const aiSection = container.querySelector("#setup-category-ai");
    const workflowSection = container.querySelector("#setup-category-workflow");

    expect(hardwareSection).toHaveAttribute("data-inactive", "false");
    expect(appsSection).toHaveAttribute("data-inactive", "true");
    expect(aiSection).toHaveAttribute("data-inactive", "true");
    expect(workflowSection).toHaveAttribute("data-inactive", "true");

    // All hardware items and bundled gadgets now appear individually
    expect(screen.getByText("MacBook Pro (M5 Pro)")).toBeInTheDocument();
    expect(screen.getByText("Personal Desktop PC")).toBeInTheDocument();
    expect(screen.getByText("2× AOC Gaming Q27G42XE")).toBeInTheDocument();
    expect(
      screen.getByText("Amazon Basics Electric Standing Desk"),
    ).toBeInTheDocument();
    expect(screen.getByText("Redragon Vishnu")).toBeInTheDocument();
    expect(
      screen.getByText("Redragon K1NG PRO (M916-PRO-1K)"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("FIFINE USB Condenser Microphone Kit"),
    ).toBeInTheDocument();
    expect(screen.getByText("Logitech Brio 105")).toBeInTheDocument();
    expect(screen.getByText("Redragon Zeus")).toBeInTheDocument();
    expect(screen.getByText("Beats Studio Pro")).toBeInTheDocument();
    expect(screen.getByText("Samsung Galaxy Buds2 Pro")).toBeInTheDocument();
    expect(screen.getByText("Samsung Galaxy S24 (512GB)")).toBeInTheDocument();
    expect(screen.getByText("Kindle")).toBeInTheDocument();

    // Non-hardware items & PC details exist in initial HTML without JS interaction
    expect(screen.getByText("Chrome")).toBeInTheDocument();
    expect(screen.getByText("Bruno")).toBeInTheDocument();
    expect(
      screen.getByText("Antigravity & Antigravity CLI"),
    ).toBeInTheDocument();
    expect(screen.getByText("Windows & WSL2")).toBeInTheDocument();
    expect(screen.getByText("Cooler Master MWE Gold 750W")).toBeInTheDocument();

    // Fallback no-JS anchor navigation links point to every category section
    const noJsNav = container.querySelector("[data-setup-nojs-nav]");
    expect(noJsNav).toBeInTheDocument();
    expect(
      noJsNav?.querySelector('a[href="#setup-category-apps"]'),
    ).toBeInTheDocument();
  });

  it("toggles active sections cleanly across Hardware, All, and AI filters", () => {
    const props = buildExplorerProps("en");
    const { container } = render(<SetupExplorer {...props} />);

    const filterGroup = screen.getByRole("group", {
      name: enMessages.SetupPage.filter_aria_label,
    });
    const hardwareButton = within(filterGroup).getByRole("button", {
      name: /^Hardware$/i,
    });
    const aiButton = within(filterGroup).getByRole("button", {
      name: /^AI$/i,
    });
    const allButton = within(filterGroup).getByRole("button", {
      name: /^All$/i,
    });

    fireEvent.click(allButton);

    expect(allButton).toHaveAttribute("aria-pressed", "true");
    expect(hardwareButton).toHaveAttribute("aria-pressed", "false");
    expect(container.querySelector("#setup-category-hardware")).toHaveAttribute(
      "data-inactive",
      "false",
    );
    expect(container.querySelector("#setup-category-apps")).toHaveAttribute(
      "data-inactive",
      "false",
    );
    expect(container.querySelector("#setup-category-ai")).toHaveAttribute(
      "data-inactive",
      "false",
    );
    expect(container.querySelector("#setup-category-workflow")).toHaveAttribute(
      "data-inactive",
      "false",
    );

    fireEvent.click(aiButton);

    expect(aiButton).toHaveAttribute("aria-pressed", "true");
    expect(allButton).toHaveAttribute("aria-pressed", "false");
    expect(container.querySelector("#setup-category-ai")).toHaveAttribute(
      "data-inactive",
      "false",
    );
    expect(container.querySelector("#setup-category-hardware")).toHaveAttribute(
      "data-inactive",
      "true",
    );
    expect(container.querySelector("#setup-category-apps")).toHaveAttribute(
      "data-inactive",
      "true",
    );
  });

  it("renders item photo cleanly when available", () => {
    const props = buildExplorerProps("en");
    const groupsWithPhoto = props.groups.map((group) =>
      group.category === "hardware"
        ? {
            ...group,
            subgroups: group.subgroups.map((subgroup) => ({
              ...subgroup,
              items: subgroup.items.map((item) =>
                item.id === "webcam"
                  ? {
                      ...item,
                      photo: {
                        src: "/images/setup/brio-105.webp",
                        alt: "Logitech Brio 105 on desk",
                      },
                    }
                  : item,
              ),
            })),
          }
        : group,
    );

    render(<SetupExplorer groups={groupsWithPhoto} labels={props.labels} />);

    const img = screen.getByRole("img", {
      name: "Logitech Brio 105 on desk",
    });
    expect(img).toHaveAttribute("src", "/images/setup/brio-105.webp");
  });

  it("renders Portuguese translations cleanly with subgroups and all categories", () => {
    const props = buildExplorerProps("br");
    render(<SetupExplorer {...props} />);

    const filterGroup = screen.getByRole("group", {
      name: brMessages.SetupPage.filter_aria_label,
    });

    expect(
      within(filterGroup).getByRole("button", { name: /^Hardware$/i }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Computadores & Mesa")).toBeInTheDocument();
    expect(screen.getByText("Periféricos & Acessórios")).toBeInTheDocument();
    expect(screen.getByText("Áudio, Mobile & Leitura")).toBeInTheDocument();
    expect(screen.getByText("PC Desktop Pessoal")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Hardware & Gadgets" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Apps do Dia a Dia" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Ferramentas de IA" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "OS & Terminal" }),
    ).toBeInTheDocument();
  });
});
