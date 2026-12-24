import { notFound } from 'next/navigation';
import ContentPage from '@/components/ContentPage';
import { pages } from '@/data/pages';
import { meta } from '@/data/meta';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) return {};
  const m = meta[page.meta];
  return buildMetadata({ path: m.path, title: m.title, description: m.description, noindex: m.noindex });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  return <ContentPage page={page} />;
}
