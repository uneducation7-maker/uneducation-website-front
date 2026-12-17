
import { useEffect } from "react";

const SITE_URL = "https://uneducation.edu.np";

export default function SEO({
  title,
  description,
  path = "/",
  image = "/og-image.jpg"
}) {
  useEffect(() => {
    const fullTitle = `${title} | U.N. Education Nepal`;
    const canonicalUrl = new URL(path, SITE_URL).href;
    const imageUrl = new URL(image, SITE_URL).href;

    document.title = fullTitle;

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    setMeta("name", "description", description);

    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", imageUrl);

    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }

    canonical.setAttribute("href", canonicalUrl);

  }, [title, description, path, image]);

  return null;
}
