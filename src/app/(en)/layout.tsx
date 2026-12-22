import type { Metadata } from "next";
import { RootHtml, metaFor } from "../RootHtml";

export { viewport } from "../RootHtml";
export const metadata: Metadata = metaFor("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="en">{children}</RootHtml>;
}
