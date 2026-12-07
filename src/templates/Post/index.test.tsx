import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Post } from ".";

vi.mock("@/actions/posts", () => ({
  getPostById: vi.fn().mockResolvedValue({
    data: {
      id: "test-post",
      title: "Test Post Title",
      date: "2026-01-10",
      description: "Test description",
      imgSrc: "",
      tags: ["nextjs", "tailwind"],
      isPublished: true,
    },
  }),
}));

vi.mock("@/lib/posts", () => ({
  getPostData: vi.fn().mockReturnValue({
    content: "Test MDX body",
  }),
}));

vi.mock("@/components/PageWrapper", () => ({
  PageWrapper: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="page-wrapper">{children}</div>
  ),
}));

vi.mock("@/components/ScrollProgress", () => ({
  ScrollProgress: () => <div id="scroll-indicator" />,
}));

vi.mock("@/components/BackButton", () => ({
  BackButton: () => <button type="button">Back</button>,
}));

vi.mock("@/components/MDXContent", () => ({
  MDXContent: ({ content }: { content: string }) => <div>{content}</div>,
}));

describe("Post template", () => {
  it("should render scroll progress bar and responsive article layout", async () => {
    const ui = await Post({ id: "test-post", language: "en" });
    const { container } = render(ui);

    expect(container.querySelector("#scroll-indicator")).toBeInTheDocument();

    const article = screen.getByRole("article");
    expect(article).toHaveClass("w-full", "min-w-0", "items-center");
    expect(screen.getByText("Test Post Title")).toBeInTheDocument();
  });
});
