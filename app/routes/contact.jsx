import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("contact");
}

export default function Route() {
  return <ContentPage slug="contact" />;
}

