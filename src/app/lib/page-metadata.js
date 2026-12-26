import { absoluteUrl } from "./site";

const SOCIAL_IMAGE = absoluteUrl("/assets/images/falcoon_hero-image-v2.png");

export function createPageMetadata({ title, description, path, index = true }) {
  return {
    title,
    description,
    robots: { index, follow: index },
    ...(index && {
      alternates: { canonical: path },
      openGraph: {
        title,
        description,
        url: absoluteUrl(path),
        type: "website",
        locale: "en_GB",
        siteName: "Falcoon",
        images: [SOCIAL_IMAGE],
      },
    }),
  };
}
