import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("digital-solutions");
}

export default function Route() {
  return <ContentPage slug="digital-solutions" />;
}

