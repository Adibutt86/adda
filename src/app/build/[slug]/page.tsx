import { detailRoute } from "@/lib/details";

const route = detailRoute("build");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
