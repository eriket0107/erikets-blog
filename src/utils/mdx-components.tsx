import { Typography } from "@/components/Typography";
import { ReactNode } from "react";

import CodeSnippet from "@/components/CodeSnippet";
import { Link } from "../components/Link";
import { Button } from "../components/ui/button";
import ArticleImage from "../components/ArticleImage";
import YoutubeEmbed from "../components/YoutubeEmbed";
import { CopyButton } from "@/components/CopyButton";

const COMPONENT_MAP = {
  h1: ({ children }: { children: ReactNode }) => (
    <Typography.H1 className="mt-8 mb-6 text-3xl font-bold text-primary">
      {children}
    </Typography.H1>
  ),
  h2: ({ children }: { children: ReactNode }) => (
    <Typography.H2 className="mt-6 mb-4 text-2xl font-semibold text-primary">
      {children}
    </Typography.H2>
  ),
  h3: ({ children }: { children: ReactNode }) => (
    <Typography.H3 className="mt-5 mb-3 text-xl font-semibold text-primary">
      {children}
    </Typography.H3>
  ),
  p: ({ children }: { children: ReactNode }) => (
    <Typography.P className="mb-4 w-auto text-base leading-7 text-wrap text-primary [button_&]:mt-0 [button_&]:mb-0">
      {children}
    </Typography.P>
  ),
  a: ({ href, children }: { href?: string; children: ReactNode }) => (
    <a
      href={href}
      className="text-blue-600 transition-all hover:text-blue-800 hover:underline"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  ),
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="mb-4 list-inside list-disc space-y-2 text-primary">
      {children}
    </ul>
  ),
  ol: ({ children }: { children: ReactNode }) => (
    <ol className="mb-4 list-inside list-decimal space-y-2 text-primary">
      {children}
    </ol>
  ),
  li: ({ children }: { children: ReactNode }) => (
    <li className="text-primary">{children}</li>
  ),
  code: ({ children }: { children: ReactNode }) => (
    <code className="mb-4 rounded bg-slate-100 px-2 py-1 font-mono text-sm wrap-break-word text-muted-foreground dark:bg-gray-800">
      {children}
    </code>
  ),
  pre: ({ children }: { children: ReactNode }) => (
    <div className="relative w-full max-w-full min-w-0">
      <CopyButton clipboard={children} />
      <pre className="mb-4 max-w-full overflow-x-auto rounded-lg border bg-slate-100 p-4 pr-12 text-foreground dark:bg-gray-800">
        {children}
      </pre>
    </div>
  ),
  blockquote: ({ children }: { children: ReactNode }) => (
    <blockquote className="mb-4 border-l-4 border-gray-300 pl-4 text-gray-600 italic">
      {children}
    </blockquote>
  ),

  CodeSnippet,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Link: (props: any) => <Link target="_blank" {...props} />,
  // TextPopover: TextPopover,
  ArticleImage,
  Button,
  // ExpandableContent: ExpandableContent,
  YoutubeEmbed,
};

export default COMPONENT_MAP;
