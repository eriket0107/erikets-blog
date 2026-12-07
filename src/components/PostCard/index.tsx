import Image from "next/image";
import { Box } from "../Box";
import { Typography } from "../Typography";
import { PostType } from "@/interfaces/post";
import { Link } from "../Link";
import { truncateString } from "@/utils";
import { Tag } from "../Tag";

interface PaginationProps {
  post: PostType;
  ariaPosinset?: number;
  ariaSetsize?: number;
  hasImage?: boolean;
}

const MAX_CHARACTERS_LENGTH = 110;
const MAX_TAG_LENGTH = 10;

export const PostCard = ({
  post,
  ariaPosinset,
  ariaSetsize,
  hasImage = true,
}: PaginationProps) => {
  const { description, imgSrc, title, date, id, tags } = post;
  const truncatedDescription = truncateString(
    description,
    MAX_CHARACTERS_LENGTH,
  );

  const dateTime = new Date(date + "T00:00:00").toLocaleDateString("pt-BR");
  return (
    <Box
      as="article"
      direction="col"
      gap="4"
      height="auto"
      className="m-0 min-w-0 snap-center md:mx-auto"
      aria-posinset={ariaPosinset}
      aria-setsize={ariaSetsize}
    >
      <Link
        href={`/post/${id}`}
        className="group block w-full min-w-0 rounded-sm transition-all transition-discrete focus:outline-2 focus:outline-offset-2 focus:outline-accent md:hover:scale-99 md:hover:opacity-85 md:hover:shadow-md/5 md:hover:shadow-accent-foreground"
        aria-label={`Read full post: ${title}`}
      >
        <Box height="auto" className="min-w-0 flex-col rounded-sm md:flex-row">
          {hasImage && (
            <Box
              height={"216px"}
              className="relative min-w-[300px] overflow-hidden rounded-t-sm md:w-full md:rounded-l-sm md:rounded-r-none"
            >
              <Image
                fill
                src={imgSrc}
                alt={`Cover image for blog post: ${title}`}
                className="object-cover transition-all transition-discrete md:group-hover:scale-115"
              />
            </Box>
          )}
          <Box
            direction="col"
            height="auto"
            className="group mt-1 min-h-[216px] w-full min-w-0 items-center transition-all md:mt-0 md:max-w-[700px] md:items-start md:p-4"
            gap="2"
          >
            <Typography.H3 className="mr-auto min-w-0 wrap-break-word text-primary group-hover:underline md:mr-0">
              {title}
            </Typography.H3>
            <Box gap="2" height="auto" className="flex-wrap">
              {tags?.map((tag) => (
                <Tag key={tag}>{truncateString(tag, MAX_TAG_LENGTH)}</Tag>
              ))}
            </Box>

            <Box
              direction="col"
              height="auto"
              justify="between"
              className="min-w-0"
            >
              <Typography.P className="w-full min-w-0 wrap-break-word text-primary">
                {truncatedDescription}
              </Typography.P>
              <time dateTime={date} className="text-muted-foreground underline">
                {dateTime}
              </time>
            </Box>
          </Box>
        </Box>
      </Link>
    </Box>
  );
};
