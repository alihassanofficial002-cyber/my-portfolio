import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("web-development");
}

export default function Route() {
  return <ContentPage slug="web-development" />;
}

