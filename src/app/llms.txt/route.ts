import { REVALIDATE_SECONDS } from "@/constants/revalidate";
import { buildLlmsTxt } from "@/lib/profile";

// Next.js segment config requires a static literal; matches REVALIDATE_SECONDS.ONE_DAY
export const revalidate = 86400;

export async function GET() {
  const body = await buildLlmsTxt();

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": `public, max-age=${REVALIDATE_SECONDS.ONE_HOUR}, s-maxage=${REVALIDATE_SECONDS.ONE_DAY}`,
    },
  });
}
