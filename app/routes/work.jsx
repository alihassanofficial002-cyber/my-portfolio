import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("work");
}

export default function Route() {
  return <ContentPage slug="work" />;
}

