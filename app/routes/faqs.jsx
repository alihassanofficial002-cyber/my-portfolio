import ContentPage, { getPageMeta } from "../pageContent.jsx";

export function meta() {
  return getPageMeta("faqs");
}

export default function Route() {
  return <ContentPage slug="faqs" />;
}

