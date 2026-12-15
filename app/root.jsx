import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import SiteLayout from "./components/SiteLayout";
import "../src/index.css";

export function meta() {
  return [
    { title: "VEXORA TECHNOLOGIES | Building Digital Possibilities" },
    {
      name: "description",
      content:
        "VEXORA TECHNOLOGIES builds modern websites, web applications, admin dashboards and practical digital solutions for businesses.",
    },
    { name: "author", content: "VEXORA TECHNOLOGIES" },
    { name: "robots", content: "index, follow, max-image-preview:large" },
    { property: "og:type", content: "website" },
    {
      property: "og:title",
      content: "VEXORA TECHNOLOGIES | Building Digital Possibilities",
    },
    {
      property: "og:description",
      content:
        "Modern web development, software solutions and digital experiences for businesses.",
    },
    { property: "og:site_name", content: "VEXORA TECHNOLOGIES" },
    { property: "og:locale", content: "en_PK" },
    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:title",
      content: "VEXORA TECHNOLOGIES | Building Digital Possibilities",
    },
    {
      name: "twitter:description",
      content:
        "Building Digital Possibilities through modern websites, applications and digital solutions.",
    },
  ];
}

export function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#101311" />
        <meta
          name="google-site-verification"
          content="zBr_R-Vrhx5raXgwPqhFu-dY9mBpmixCKkghTXFJd9M"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  );
}
