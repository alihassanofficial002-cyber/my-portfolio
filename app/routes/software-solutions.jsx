import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("software-solutions");
}

export default function Route() {
  return <ContentPage slug="software-solutions" />;
}

