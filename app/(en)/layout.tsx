import { RootDocument, rootMetadata, rootViewport } from "../_root/RootDocument";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
