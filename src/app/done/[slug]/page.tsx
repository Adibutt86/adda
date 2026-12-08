import { detailRoute } from "@/lib/details";

const route = detailRoute("done");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
