import { detailRoute } from "@/lib/details";

const route = detailRoute("tek");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
