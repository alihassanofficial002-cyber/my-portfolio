import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("case-studies");
}

export default function Route() {
  return <ContentPage slug="case-studies" />;
}

