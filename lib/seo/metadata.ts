import type { Metadata } from "next";

import { siteConfig } from "@/lib/config/site";
import { socialImage } from "@/lib/config/social";

type PageMetadataOptions = {
  title: Metadata["title"];
  description: string;
  path: string;
  /** Optional override for the social title, when it should read differently from the page title. */
  socialTitle?: string;
  type?: "website" | "article";
  image?: { url: string; width?: number; height?: number; alt?: string };
};

/**
 * Builds page metadata with a complete Open Graph and Twitter block.
 *
 * Next.js merges metadata shallowly: a page-level `openGraph` object replaces
 * the layout's entirely. Using this helper keeps the social image, site name,
 * locale and type present on every page so Facebook, LinkedIn and X previews
 * are never missing.
 */
export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
  type = "website",
  image = socialImage,
}: PageMetadataOptions): Metadata {
  const titleText =
    typeof title === "string" ? title : title && "absolute" in title ? title.absolute : siteConfig.name;

  const ogTitle =
    socialTitle ??
    (typeof title === "string" && !title.includes(siteConfig.name)
      ? `${title} | ${siteConfig.name}`
      : titleText);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: siteConfig.name,
      locale: "en_ZA",
      url: path,
      title: ogTitle,
      description,
      images: [
        {
          url: image.url,
          width: image.width,
          height: image.height,
          alt: image.alt ?? socialImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [{ url: image.url, alt: image.alt ?? socialImage.alt }],
    },
  };
}
