import type { Metadata } from "next";

export const SITE_URL = "https://www.apexlabaus.com";
export const SITE_NAME = "Apex Labs Australia";
export const SITE_EMAIL = "andy@peptideapex.com";
export const SITE_TELEGRAM = "https://t.me/apexlabaus";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = "/hero/apex-vials-social.jpg",
  imageAlt = "Apex-labelled research vials",
}: PageMetadataOptions): Metadata {
  const images = [{ url: image, alt: imageAlt }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AU",
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
