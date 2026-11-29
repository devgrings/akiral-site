import { caseRoute } from "@/lib/case-route";

const r = caseRoute("en");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
