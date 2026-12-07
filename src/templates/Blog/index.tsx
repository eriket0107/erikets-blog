import { getAllPosts } from "@/actions/posts";
import { PageWrapper } from "@/components/PageWrapper";
import { Typography } from "@/components/Typography";
import { getTranslations } from "next-intl/server";
import { VirtualizedPostFeed } from "@/components/VirtualizedPostFeed";
import { SearchInput } from "@/components/SearchInput";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Activity } from "react";

const SEARCH_DISPLAY_THRESHOLD = 5;

export const BlogPage = async ({
  initialQuery = "",
}: {
  initialQuery?: string;
}) => {
  const posts = await getAllPosts({ searchQuery: initialQuery });
  const t = await getTranslations("BlogPage");
  const isToDisplaySearch =
    (!!posts.data.length && posts.data.length > SEARCH_DISPLAY_THRESHOLD) ||
    !!initialQuery.length;

  return (
    <PageWrapper>
      <ScrollProgress />
      <Typography.H2
        id="intro-blog"
        className="animate-fade-in-fast w-full max-w-175 min-w-0 pt-10 text-left text-accent-foreground"
      >
        {t("title")}
      </Typography.H2>

      <Activity mode={isToDisplaySearch ? "visible" : "hidden"}>
        <SearchInput placeholder={t("search_placeholder")} />
      </Activity>

      <Activity mode={!!initialQuery.length ? "visible" : "hidden"}>
        <Typography.Small className="mb-4 min-w-0 text-center wrap-break-word text-muted-foreground">
          {posts.data.length}{" "}
          {posts.data.length === 1 ? "result found" : "results found"} | "
          {initialQuery}"
        </Typography.Small>
      </Activity>
      <VirtualizedPostFeed posts={posts.data} />
    </PageWrapper>
  );
};
