import type { Metadata } from "next";
import { RootHtml, metaFor } from "../../RootHtml";

export { viewport } from "../../RootHtml";
export const metadata: Metadata = metaFor("ar");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="ar">{children}</RootHtml>;
}
