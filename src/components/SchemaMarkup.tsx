import React from "react";
import JsonLd from "@/components/JsonLd";
import { HOME_FAQ } from "@/data/homeFaq";
import { faqNode, graph, hospitalNode, websiteNode } from "@/lib/seo";

// Homepage structured data: the hospital entity, the website and the FAQ section.
export default function SchemaMarkup() {
  return <JsonLd data={graph(websiteNode(), hospitalNode(true), faqNode(HOME_FAQ))} />;
}
