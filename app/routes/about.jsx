import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("about");
}

export default function Route() {
  return <ContentPage slug="about" />;
}

