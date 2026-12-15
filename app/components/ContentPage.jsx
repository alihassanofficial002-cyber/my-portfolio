import InnerPage from "./InnerPage";
import { pageContent } from "../data/pageContent";

export default function ContentPage({ page }) {
  const data = pageContent[page];

  return (
    <InnerPage
      number={data.number}
      eyebrow={data.eyebrow}
      title={data.title}
      accent={data.accent}
      description={data.description}
      sections={data.sections}
      ctaTitle={data.ctaTitle}
      ctaText={data.ctaText}
    />
  );
}
