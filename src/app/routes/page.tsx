import { data, redirect, useLoaderData, type LoaderFunctionArgs, type MetaArgs } from 'react-router';
import { FaqShell } from '../components/FaqShell';
import { CategoryView, OverviewView, QuestionView } from '../components/Views';
import { faq, pageData, resolvePage } from '../lib/faq.server';
import { pageMeta } from '../lib/seo';
import { useFocusHeading } from '../lib/useFocusHeading';
import type { PageData } from '../lib/view';

/** Overview, category and question pages, plus redirects for former URLs (src/core/paths.ts). */
export function loader({ params }: LoaderFunctionArgs): PageData {
  const r = resolvePage(faq(), params.lang, params.page);
  if (r.kind === 'redirect') throw redirect(r.to, 301);
  if (r.kind === 'missing') throw data(null, { status: 404 });
  return pageData(r);
}

export const meta = ({ loaderData }: MetaArgs<typeof loader>) => pageMeta(loaderData as PageData | undefined);

export default function Page() {
  const d = useLoaderData<typeof loader>();
  const v = d.view;
  useFocusHeading(d.path);
  return (
    <FaqShell data={d} titleIsHeading={v.kind === 'overview'}>
      {v.kind === 'overview' && <OverviewView view={v} />}
      {v.kind === 'category' && <CategoryView data={d} view={v} />}
      {v.kind === 'question' && <QuestionView data={d} view={v} />}
    </FaqShell>
  );
}
