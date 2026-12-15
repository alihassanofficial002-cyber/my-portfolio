import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("careers");
}

export default function Route() {
  return <ContentPage slug="careers" />;
}

