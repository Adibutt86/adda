import type { Metadata } from "next";
import { notFound } from "next/navigation";
import data from "@/data/details.json";
import DetailPage from "@/components/DetailPage";

type Link = { label: string; href: string };

export type Detail = {
  path: string;
  variant: string;
  section: { name: string; href: string; colour: string; word: string };
  type_label: string;
  title: string;
  description: string;
  lead: string;
  chips?: string[];
  status?: string;
  template_preview?: boolean;
  visual: { kind: string; name?: string; caption?: string; labels?: string[]; single?: boolean };
  blocks: {
    heading: string;
    paragraphs?: string[];
    items?: string[][];
    testimonial?: boolean;
    pending?: string;
  }[];
  facts: string[][];
  facts_note?: string;
  copy_link?: boolean;
  actions: (Link & { style: string })[];
  related: {
    eyebrow: string;
    title: string;
    items: { title: string; small: string; text: string; href: string; colour: string }[];
  };
  cta: { eyebrow: string; title: string; lead: string; primary: Link; secondary: Link };
};

// Today the content comes from a JSON file. To use a CMS or database later,
// replace these two functions.
const pages = data.pages as unknown as Detail[];
const getSlugs = (section: string) =>
  pages.filter((p) => p.path.startsWith(`${section}/`)).map((p) => p.path.slice(section.length + 1));
const getDetail = (path: string) => pages.find((p) => p.path === path);

type Props = { params: Promise<{ slug: string }> };

export function detailRoute(section: string) {
  const load = async ({ params }: Props) => getDetail(`${section}/${(await params).slug}`);

  return {
    generateStaticParams: () => getSlugs(section).map((slug) => ({ slug })),

    async generateMetadata(props: Props): Promise<Metadata> {
      const page = await load(props);
      if (!page) return {};
      const name = page.template_preview ? `${page.type_label} (template preview)` : page.title;
      return {
        title: `${name} – ${page.section.name} | ADDA`,
        description: page.description,
        ...(page.template_preview && { robots: { index: false } }),
      };
    },

    async Page(props: Props) {
      const page = await load(props);
      if (!page) notFound();
      return <DetailPage page={page} />;
    },
  };
}
