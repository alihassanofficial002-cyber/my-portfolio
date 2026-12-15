import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("services");
}

export default function Route() {
  return <ContentPage slug="services" />;
}

