import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("process");
}

export default function Route() {
  return <ContentPage slug="process" />;
}

