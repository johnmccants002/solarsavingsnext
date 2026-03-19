import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

type MetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
  imagePath?: string;
};

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  imagePath = "/opengraph-image",
}: MetadataOptions = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.title}`
    : `${siteConfig.title} | Estimate Whether Solar Is Worth It`;
  const url = absoluteUrl(path);
  const image = absoluteUrl(imagePath);

  return {
    metadataBase: new URL(siteConfig.url),
    title: pageTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [image],
    },
    category: "home improvement",
  };
}
