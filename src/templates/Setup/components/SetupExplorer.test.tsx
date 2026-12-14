import { render, screen, within } from "@testing-library/react";
import { createTranslator, NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import brMessages from "../../../../messages/br.json";
import enMessages from "../../../../messages/en.json";
import { SETUP_CATEGORIES, SETUP_ITEMS } from "../constants/setup";
import { SetupFilterKey, SetupLabels } from "../models/setup";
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

  return { groups, labels, messages };
};

const renderExplorer = (
  locale: "en" | "br" = "en",
  activeFilter?: SetupFilterKey,
  customGroups?: ReturnType<typeof buildExplorerProps>["groups"],
) => {
  const { groups, labels, messages } = buildExplorerProps(locale);
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      <SetupExplorer
        groups={customGroups ?? groups}
        labels={labels}
        activeFilter={activeFilter}
      />
    </NextIntlClientProvider>,
  );
};

describe("SetupExplorer", () => {
  it("renders URL-linked filter pills with Hardware active by default while keeping all items in DOM", () => {
    const { container } = renderExplorer("en");

    const filterNav = screen.getByRole("navigation", {
      name: enMessages.SetupPage.filter_aria_label,
    });
    const filterLinks = within(filterNav).getAllByRole("link");

    expect(filterLinks.map((link) => link.textContent)).toEqual([
      "Hardware",
      "Apps",
      "AI",
      "OS & Terminal",
      "All",
    ]);
    expect(filterLinks[0]).toHaveAttribute("aria-current", "page");
    expect(filterLinks[0]).toHaveAttribute(
      "href",
      "/en/setup?category=hardware",
    );
    expect(filterLinks[1]).toHaveAttribute("href", "/en/setup?category=apps");
    expect(filterLinks[2]).toHaveAttribute("href", "/en/setup?category=ai");
    expect(filterLinks[3]).toHaveAttribute(
      "href",
      "/en/setup?category=workflow",
    );
    expect(filterLinks[4]).toHaveAttribute("href", "/en/setup?category=all");
    expect(filterLinks[4]).not.toHaveAttribute("aria-current");

    expect(container.querySelector("#setup-category-hardware")).toHaveAttribute(
      "data-inactive",
      "false",
    );
    expect(container.querySelector("#setup-category-apps")).toHaveAttribute(
      "data-inactive",
      "true",
    );
    expect(container.querySelector("#setup-category-ai")).toHaveAttribute(
      "data-inactive",
      "true",
    );
    expect(container.querySelector("#setup-category-workflow")).toHaveAttribute(
      "data-inactive",
      "true",
    );

    expect(screen.getByText("MacBook Pro (M5 Pro)")).toBeInTheDocument();
    expect(screen.getByText("Personal Desktop PC")).toBeInTheDocument();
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
    expect(screen.getByText("Chrome")).toBeInTheDocument();
    expect(screen.getByText("Bruno")).toBeInTheDocument();
    expect(
      screen.getByText("Antigravity & Antigravity CLI"),
    ).toBeInTheDocument();
    expect(screen.getByText("Windows & WSL2")).toBeInTheDocument();
    expect(screen.getByText("Cooler Master MWE Gold 750W")).toBeInTheDocument();
  });

  it("activates matching sections cleanly when activeFilter is 'apps', 'ai', or 'all'", () => {
    const { container, rerender } = renderExplorer("en", "apps");

    expect(container.querySelector("#setup-category-apps")).toHaveAttribute(
      "data-inactive",
      "false",
    );
    expect(container.querySelector("#setup-category-hardware")).toHaveAttribute(
      "data-inactive",
      "true",
    );

    const { groups, labels, messages } = buildExplorerProps("en");
    rerender(
      <NextIntlClientProvider locale="en" messages={messages}>
        <SetupExplorer groups={groups} labels={labels} activeFilter="all" />
      </NextIntlClientProvider>,
    );

    const filterNav = screen.getByRole("navigation", {
      name: enMessages.SetupPage.filter_aria_label,
    });
    expect(
      within(filterNav).getByRole("link", { name: /^All$/i }),
    ).toHaveAttribute("aria-current", "page");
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
  });

  it("renders item photo cleanly when available", () => {
    const { groups } = buildExplorerProps("en");
    const groupsWithPhoto = groups.map((group) =>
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

    renderExplorer("en", "hardware", groupsWithPhoto);

    const img = screen.getByRole("img", {
      name: "Logitech Brio 105 on desk",
    });
    expect(img).toHaveAttribute("src", "/images/setup/brio-105.webp");
  });

  it("renders Portuguese translations cleanly with subgroups and localized filter links", () => {
    renderExplorer("br");

    const filterNav = screen.getByRole("navigation", {
      name: brMessages.SetupPage.filter_aria_label,
    });
    const hardwareLink = within(filterNav).getByRole("link", {
      name: /^Hardware$/i,
    });

    expect(hardwareLink).toHaveAttribute("aria-current", "page");
    expect(hardwareLink).toHaveAttribute("href", "/br/setup?category=hardware");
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
