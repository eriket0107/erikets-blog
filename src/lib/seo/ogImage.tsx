import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getSiteHost } from "@/lib/seo/siteUrl";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export const OG_IMAGE_CONTENT_TYPE = "image/png";
export const OG_IMAGE_ALT = "Coffee & Vanilla Code · Erik Oliveira";

export interface OgCopy {
  brand: string;
  role: string;
  tagline: string;
  location: string;
}

const OG_COPY_BY_LOCALE: Record<"en" | "br", OgCopy> = {
  en: {
    brand: "coffee & vanilla code",
    role: "Erik Oliveira · Software Engineer",
    tagline: "Software engineering, architecture, and daily craft.",
    location: "Braga, Portugal",
  },
  br: {
    brand: "coffee & vanilla code",
    role: "Erik Oliveira · Engenheiro de Software",
    tagline: "Engenharia de software, arquitetura e aprendizado contínuo.",
    location: "Braga, Portugal",
  },
};

export const getOgCopy = (locale: string): OgCopy =>
  locale === "br" ? OG_COPY_BY_LOCALE.br : OG_COPY_BY_LOCALE.en;

let cachedCoffeeDataUri: string | null = null;

const getCoffeeIconDataUri = async (): Promise<string> => {
  if (cachedCoffeeDataUri) {
    return cachedCoffeeDataUri;
  }

  const coffeeBuffer = await readFile(
    join(process.cwd(), "public/coffee.png"),
    "base64",
  );
  cachedCoffeeDataUri = `data:image/png;base64,${coffeeBuffer}`;
  return cachedCoffeeDataUri;
};

export const createOgImageResponse = async (
  locale: string,
): Promise<ImageResponse> => {
  const copy = getOgCopy(locale);
  const host = getSiteHost();
  const coffeeSrc = await getCoffeeIconDataUri();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background:
          "linear-gradient(135deg, #0b1120 0%, #101828 58%, #154b96 100%)",
        color: "#f8fafc",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            padding: "10px 22px",
            borderRadius: "9999px",
            background: "rgba(59, 130, 246, 0.16)",
            border: "1px solid rgba(59, 130, 246, 0.35)",
            fontSize: 22,
            fontWeight: 500,
            color: "#bfdbfe",
          }}
        >
          <span>{copy.role}</span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 22,
            color: "#94a3b8",
          }}
        >
          {copy.location}
        </div>
      </div>

      {/* Center brand hero */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coffeeSrc}
            alt="Coffee cup icon"
            width={88}
            height={88}
            style={{
              borderRadius: "16px",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#f8fafc",
            }}
          >
            {copy.brand}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "180px",
            height: "5px",
            borderRadius: "9999px",
            background: "linear-gradient(90deg, #3b82f6 0%, #039bb6 100%)",
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 30,
            lineHeight: 1.4,
            color: "#cbd5e1",
            maxWidth: "880px",
          }}
        >
          {copy.tagline}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          borderTop: "1px solid rgba(148, 163, 184, 0.22)",
          paddingTop: "24px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            fontWeight: 600,
            color: "#60a5fa",
          }}
        >
          {host}
        </div>
        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          <span>en · br</span>
        </div>
      </div>
    </div>,
    {
      ...OG_IMAGE_SIZE,
    },
  );
};
